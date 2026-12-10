import { z } from "zod";

export const assessmentInputSchema = z.object({
  experience: z.enum(["belum_pernah", "pernah_mengikuti", "sedang_aktif"], {
    message: "Pilih pengalaman seleksi CPNS terlebih dahulu.",
  }),
  learning_priority: z.enum(["TWK", "TIU", "TKP", "belum_tahu"], {
    message: "Pilih materi yang paling menantang bagimu.",
  }),
  daily_study_minutes: z.union(
    [z.literal(15), z.literal(30), z.literal(60), z.literal(90)],
    {
      message:
        "Pilih durasi belajar harian yang valid (15, 30, 60, atau 90 menit).",
    }
  ),
  preparation_period: z.enum(
    ["kurang_2_minggu", "2_4_minggu", "1_2_bulan", "lebih_2_bulan"],
    {
      message: "Pilih target waktu persiapanmu.",
    }
  ),
  budget: z.union(
    [z.literal(0), z.literal(30000), z.literal(60000), z.literal(100000)],
    {
      message: "Pilih rentang budget yang valid.",
    }
  ),
  diagnostic_answers: z
    .object({
      twk: z.string().optional(),
      tiu: z.string().optional(),
      tkp: z.string().optional(),
    })
    .optional(),
});

export function createAIStudyResultSchema(maxDailyMinutes: number) {
  return z.object({
    profile_summary: z.string().trim().min(10).max(800),
    learning_priority_explanation: z.string().trim().min(10).max(1000),
    study_strategy: z.string().trim().min(15).max(1200),
    weekly_plan: z
      .array(
        z.object({
          day: z.number().int().min(1).max(7),
          focus: z.enum(["TWK", "TIU", "TKP", "Evaluasi"]),
          activity: z.string().trim().min(5).max(500),
          duration_minutes: z.number().int().min(5).max(maxDailyMinutes),
        })
      )
      .length(7),
    recommendation_explanation: z.string().trim().min(10).max(1000),
    free_alternative: z.string().trim().min(10).max(800),
    disclaimer: z.string().trim().min(10).max(600),
  });
}

export const orderInputSchema = z.object({
  package_id: z.string().uuid("ID paket tidak valid."),
  assessment_id: z.string().uuid().nullable().optional(),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .email("Format email tidak valid. Contoh: nama@email.com")
    .max(254, "Email terlalu panjang."),
});
