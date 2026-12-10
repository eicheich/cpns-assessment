import { NextResponse } from "next/server";
import { assessmentInputSchema } from "@/lib/validation";
import { getActivePackages } from "@/lib/packages";
import { scoreDiagnostic } from "@/lib/diagnostic";
import { buildDeterministicRecommendation } from "@/lib/recommendation";
import { generateStudyPlan } from "@/lib/ai";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { AssessmentResponse } from "@/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = assessmentInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Data asesmen belum lengkap atau tidak valid.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { packages, source: packageSource } = await getActivePackages();
  const diagnosticScores = scoreDiagnostic(input.diagnostic_answers);
  const deterministic = buildDeterministicRecommendation(
    input,
    packages,
    diagnosticScores
  );
  const { study_plan, generation_method } = await generateStudyPlan(
    input,
    deterministic,
    diagnosticScores
  );

  let assessmentId: string | null = null;
  let persisted = false;

  const supabase = getSupabaseServerClient({ requireServiceRole: true });
  if (supabase && packageSource === "supabase") {
    try {
      const { data, error } = await supabase
        .from("assessments")
        .insert({
          experience: input.experience,
          learning_priority: input.learning_priority,
          daily_study_minutes: input.daily_study_minutes,
          preparation_period: input.preparation_period,
          budget: input.budget,
          diagnostic_scores: diagnosticScores,
          recommended_package_id: deterministic.recommended_package?.id ?? null,
          ai_result: study_plan,
          generation_method,
        })
        .select("id")
        .single();

      if (!error && data?.id) {
        assessmentId = data.id;
        persisted = true;
      }
    } catch {
      // Non-blocking: user still receives full personalized recommendation
    }
  }

  const responsePayload: AssessmentResponse = {
    assessment_id: assessmentId,
    persisted,
    generation_method,
    is_self_reported_only: diagnosticScores === null,
    primary_priority: deterministic.primary_priority,
    daily_allocation: deterministic.daily_allocation,
    recommended_package: deterministic.recommended_package,
    recommendation_reason: deterministic.recommendation_reason,
    contributing_factors: deterministic.contributing_factors,
    diagnostic_scores: diagnosticScores,
    study_plan,
  };

  return NextResponse.json(responsePayload, { status: 200 });
}
