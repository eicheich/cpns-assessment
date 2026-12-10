import type { AIStudyResult, AssessmentInput, WeeklyPlanItem } from "@/types";
import type { DeterministicRecommendation } from "./recommendation";

const PROFILE_BY_EXPERIENCE: Record<AssessmentInput["experience"], string> = {
  belum_pernah:
    "Kamu sedang membangun fondasi awal persiapan CPNS agar lebih terbiasa dengan struktur soal SKD.",
  pernah_mengikuti:
    "Kamu sudah mengenal alur seleksi CPNS dan kini berfokus memperbaiki area yang paling menentukan skor.",
  sedang_aktif:
    "Kamu berada dalam fase latihan aktif untuk menjaga konsistensi dan ketepatan waktu pengerjaan soal.",
};

function buildWeeklyPlan(
  dailyMinutes: number,
  priority: "TWK" | "TIU" | "TKP" | "Seimbang"
): WeeklyPlanItem[] {
  const mainFocus: "TWK" | "TIU" | "TKP" =
    priority === "Seimbang" ? "TIU" : priority;
  const secondaryA: "TWK" | "TIU" | "TKP" =
    mainFocus === "TIU" ? "TWK" : "TIU";
  const secondaryB: "TWK" | "TIU" | "TKP" =
    mainFocus === "TKP" ? "TWK" : "TKP";

  const shortSession = Math.max(10, Math.min(dailyMinutes, 30));

  return [
    {
      day: 1,
      focus: mainFocus,
      activity: `Memetakan konsep dasar ${mainFocus} dan mengerjakan 10 soal latihan bertahap tanpa terburu-buru.`,
      duration_minutes: dailyMinutes,
    },
    {
      day: 2,
      focus: secondaryA,
      activity: `Latihan terarah ${secondaryA} dengan mencatat pola soal yang sering memakan waktu lama.`,
      duration_minutes: dailyMinutes,
    },
    {
      day: 3,
      focus: mainFocus,
      activity: `Mengulang topik ${mainFocus} yang masih sering keliru dan menuliskan rangkuman singkat.`,
      duration_minutes: dailyMinutes,
    },
    {
      day: 4,
      focus: secondaryB,
      activity: `Berlatih skenario soal ${secondaryB} sambil menjaga kecepatan membaca inti pertanyaan.`,
      duration_minutes: shortSession,
    },
    {
      day: 5,
      focus: mainFocus,
      activity: `Simulasi mini ${mainFocus} dengan pengatur waktu untuk melatih fokus di bawah batas durasi.`,
      duration_minutes: dailyMinutes,
    },
    {
      day: 6,
      focus: "Evaluasi",
      activity:
        "Menggabungkan latihan singkat TWK, TIU, dan TKP lalu menandai jenis soal yang paling perlu diulang.",
      duration_minutes: dailyMinutes,
    },
    {
      day: 7,
      focus: "Evaluasi",
      activity:
        "Meninjau catatan kesalahan minggu ini dan menyesuaikan target belajar untuk pekan berikutnya.",
      duration_minutes: shortSession,
    },
  ];
}

/**
 * Generates a deterministic, transparent fallback study plan
 * when the LLM API is unavailable, unconfigured, or returns invalid output.
 */
export function buildFallbackStudyPlan(
  input: AssessmentInput,
  deterministic: DeterministicRecommendation,
  isSelfReportedOnly: boolean
): AIStudyResult {
  const priorityLabel =
    deterministic.primary_priority === "Seimbang"
      ? "pembagian seimbang antara TWK, TIU, dan TKP"
      : `${deterministic.primary_priority} sebagai fokus utama`;

  return {
    profile_summary: `${PROFILE_BY_EXPERIENCE[input.experience]} Dengan waktu ${
      input.daily_study_minutes
    } menit per hari, konsistensi jauh lebih penting daripada durasi panjang yang sulit dipertahankan.`,
    learning_priority_explanation: `Berdasarkan informasi yang kamu pilih, prioritas awalmu adalah ${priorityLabel}. Pendekatan ini membantu kamu membangun ketepatan sebelum mengejar kecepatan.`,
    study_strategy: `Gunakan pola belajar ${input.daily_study_minutes} menit setiap hari dengan membagi sesi menjadi latihan soal singkat dan peninjauan pembahasan. Catat setiap kesalahan agar tidak terulang di sesi berikutnya.`,
    weekly_plan: buildWeeklyPlan(
      input.daily_study_minutes,
      deterministic.primary_priority
    ),
    recommendation_explanation: deterministic.recommendation_reason,
    free_alternative:
      "Kamu dapat memanfaatkan kisi-kisi resmi SKD, latihan soal mandiri dengan pengatur waktu ponsel, serta mencatat kesalahan harian di buku catatan tanpa biaya tambahan.",
    disclaimer: isSelfReportedOnly
      ? "Rekomendasi ini disusun oleh sistem standar berdasarkan preferensi yang kamu isi (tanpa kuis diagnostik) dan bersifat edukatif, bukan jaminan kelulusan CPNS."
      : "Rekomendasi ini disusun oleh sistem standar berdasarkan preferensi dan sinyal kuis singkatmu, bersifat edukatif, dan bukan jaminan kelulusan CPNS.",
  };
}
