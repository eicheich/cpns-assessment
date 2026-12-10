import { GoogleGenAI } from "@google/genai";
import type { AIStudyResult, AssessmentInput, DiagnosticScores } from "@/types";
import type { DeterministicRecommendation } from "./recommendation";
import { createAIStudyResultSchema } from "./validation";
import { buildFallbackStudyPlan } from "./fallback";

const SYSTEM_INSTRUCTION = `You are an educational preparation assistant specializing in Indonesian CPNS learning strategies.

Your responsibility is to generate practical, personalized, and affordable study recommendations based only on validated user information provided by the application.

The application has already determined package eligibility, pricing, learning priorities, and the selected package.

Do not invent package names, prices, official requirements, examination dates, scores, statistics, or success probabilities.

Respect the user's available time and financial constraints. Never pressure the user to purchase.

Do not guarantee CPNS acceptance.

If information is insufficient, explicitly communicate uncertainty.

Provide actionable recommendations in concise, natural Bahasa Indonesia.

Return only valid JSON matching the required output schema.`;

const AI_TIMEOUT_MS = 15000;

export interface StudyPlanGenerationOutput {
  study_plan: AIStudyResult;
  generation_method: "ai" | "fallback";
}

function sanitizeText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export async function generateStudyPlan(
  input: AssessmentInput,
  deterministic: DeterministicRecommendation,
  diagnostic: DiagnosticScores | null
): Promise<StudyPlanGenerationOutput> {
  const isSelfReportedOnly = diagnostic === null;
  const apiKey = process.env.GEMINI_API_KEY;
  const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

  if (!apiKey) {
    return {
      study_plan: buildFallbackStudyPlan(
        input,
        deterministic,
        isSelfReportedOnly
      ),
      generation_method: "fallback",
    };
  }

  const ai = new GoogleGenAI({ apiKey });

  const userPayload = {
    experience: input.experience,
    self_reported_priority: input.learning_priority,
    determined_priority: deterministic.primary_priority,
    daily_study_minutes: input.daily_study_minutes,
    daily_allocation: deterministic.daily_allocation,
    preparation_period: input.preparation_period,
    budget_idr: input.budget,
    is_self_reported_only: isSelfReportedOnly,
    diagnostic_signal: diagnostic
      ? {
          total_correct: diagnostic.total_correct,
          total_questions: diagnostic.total_questions,
          twk_correct: diagnostic.twk_correct,
          tiu_correct: diagnostic.tiu_correct,
          tkp_correct: diagnostic.tkp_correct,
        }
      : null,
    selected_package: deterministic.recommended_package
      ? {
          name: deterministic.recommended_package.name,
          price_idr: deterministic.recommended_package.price,
          tryout_count: deterministic.recommended_package.tryout_count,
          access_days: deterministic.recommended_package.access_days,
        }
      : null,
    application_recommendation_reason: deterministic.recommendation_reason,
  };

  const prompt = `Buatkan rencana belajar personal dalam format JSON berdasarkan data tervalidasi berikut:
${JSON.stringify(userPayload, null, 2)}

Aturan ketat JSON output:
1. Kembalikan HANYA objek JSON valid dengan field:
   - "profile_summary": string (ringkasan profil persiapan user dalam Bahasa Indonesia)
   - "learning_priority_explanation": string (penjelasan prioritas belajar; jika is_self_reported_only=true, jelaskan bahwa ini berdasarkan preferensi mandiri)
   - "study_strategy": string (strategi belajar praktis sesuai waktu harian)
   - "weekly_plan": array tepat 7 objek dengan { "day": 1..7, "focus": "TWK"|"TIU"|"TKP"|"Evaluasi", "activity": string, "duration_minutes": number (maksimal ${input.daily_study_minutes}) }
   - "recommendation_explanation": string (penjelasan mengapa paket terpilih atau rencana gratis sesuai dengan kondisi dan budget user, tanpa menekan user membeli)
   - "free_alternative": string (alternatif belajar gratis yang tetap bisa dijalankan user)
   - "disclaimer": string (penegasan sifat edukatif dan tidak menjamin kelulusan CPNS)
2. Jangan pernah mengubah nama paket atau harga dari selected_package.
3. Jangan sebutkan persentase kelulusan atau peluang lolos.`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

    const response = await Promise.race([
      ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          temperature: 0.4,
          maxOutputTokens: 2048,
        },
      }),
      new Promise<never>((_, reject) => {
        controller.signal.addEventListener("abort", () =>
          reject(new Error("AI request timeout"))
        );
      }),
    ]).finally(() => clearTimeout(timer));

    const rawText = response.text?.trim();
    if (!rawText) {
      throw new Error("Empty AI response");
    }

    const cleanedJson = rawText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const parsedJson = JSON.parse(cleanedJson);
    const schema = createAIStudyResultSchema(input.daily_study_minutes);
    const validated = schema.parse(parsedJson);

    const sanitizedPlan: AIStudyResult = {
      profile_summary: sanitizeText(validated.profile_summary),
      learning_priority_explanation: sanitizeText(
        validated.learning_priority_explanation
      ),
      study_strategy: sanitizeText(validated.study_strategy),
      weekly_plan: validated.weekly_plan
        .map((item, idx) => ({
          day: idx + 1,
          focus: item.focus,
          activity: sanitizeText(item.activity),
          duration_minutes: Math.min(
            input.daily_study_minutes,
            Math.max(5, item.duration_minutes)
          ),
        }))
        .slice(0, 7),
      recommendation_explanation: sanitizeText(
        validated.recommendation_explanation
      ),
      free_alternative: sanitizeText(validated.free_alternative),
      disclaimer: sanitizeText(validated.disclaimer),
    };

    return {
      study_plan: sanitizedPlan,
      generation_method: "ai",
    };
  } catch {
    return {
      study_plan: buildFallbackStudyPlan(
        input,
        deterministic,
        isSelfReportedOnly
      ),
      generation_method: "fallback",
    };
  }
}
