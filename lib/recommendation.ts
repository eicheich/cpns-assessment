import type {
  AssessmentInput,
  DailyAllocation,
  DiagnosticScores,
  TryoutPackage,
} from "@/types";

export interface DeterministicRecommendation {
  primary_priority: "TWK" | "TIU" | "TKP" | "Seimbang";
  daily_allocation: DailyAllocation;
  recommended_package: TryoutPackage | null;
  recommendation_reason: string;
  contributing_factors: string[];
}

const EXPERIENCE_LABELS: Record<AssessmentInput["experience"], string> = {
  belum_pernah: "Belum pernah mengikuti seleksi CPNS",
  pernah_mengikuti: "Pernah mengikuti seleksi CPNS sebelumnya",
  sedang_aktif: "Sedang aktif mempersiapkan seleksi CPNS",
};

const PERIOD_LABELS: Record<AssessmentInput["preparation_period"], string> = {
  kurang_2_minggu: "Kurang dari 2 minggu",
  "2_4_minggu": "2–4 minggu",
  "1_2_bulan": "1–2 bulan",
  lebih_2_bulan: "Lebih dari 2 bulan",
};

function computePrimaryPriority(
  input: AssessmentInput,
  diagnostic: DiagnosticScores | null
): "TWK" | "TIU" | "TKP" | "Seimbang" {
  if (input.learning_priority !== "belum_tahu") {
    return input.learning_priority;
  }

  if (diagnostic) {
    if (!diagnostic.tiu_correct && diagnostic.twk_correct && diagnostic.tkp_correct) {
      return "TIU";
    }
    if (!diagnostic.twk_correct && diagnostic.tiu_correct && diagnostic.tkp_correct) {
      return "TWK";
    }
    if (!diagnostic.tkp_correct && diagnostic.twk_correct && diagnostic.tiu_correct) {
      return "TKP";
    }
  }

  return "Seimbang";
}

function computeDailyAllocation(
  totalMinutes: number,
  priority: "TWK" | "TIU" | "TKP" | "Seimbang"
): DailyAllocation {
  if (priority === "Seimbang") {
    const base = Math.floor(totalMinutes / 3);
    const remainder = totalMinutes - base * 3;
    return {
      TWK: base,
      TIU: base + remainder,
      TKP: base,
    };
  }

  const primaryMinutes = Math.round((totalMinutes * 0.5) / 5) * 5;
  const remaining = totalMinutes - primaryMinutes;
  const secondaryA = Math.round((remaining * 0.6) / 5) * 5;
  const secondaryB = remaining - secondaryA;

  if (priority === "TIU") {
    return { TIU: primaryMinutes, TWK: secondaryA, TKP: secondaryB };
  }
  if (priority === "TWK") {
    return { TWK: primaryMinutes, TIU: secondaryA, TKP: secondaryB };
  }
  return { TKP: primaryMinutes, TIU: secondaryA, TWK: secondaryB };
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Computes deterministic learning priority, daily minute allocation,
 * and lowest-priced suitable package based strictly on verified catalog data
 * and user constraints.
 */
export function buildDeterministicRecommendation(
  input: AssessmentInput,
  activePackages: TryoutPackage[],
  diagnostic: DiagnosticScores | null
): DeterministicRecommendation {
  const primary_priority = computePrimaryPriority(input, diagnostic);
  const daily_allocation = computeDailyAllocation(
    input.daily_study_minutes,
    primary_priority
  );

  const contributing_factors = [
    `Pengalaman: ${EXPERIENCE_LABELS[input.experience]}`,
    `Prioritas materi: ${
      primary_priority === "Seimbang"
        ? "Belum menentukan kelemahan (fokus seimbang)"
        : primary_priority
    }`,
    `Waktu belajar: ${input.daily_study_minutes} menit/hari`,
    `Target persiapan: ${PERIOD_LABELS[input.preparation_period]}`,
    `Budget: ${
      input.budget === 0
        ? "Belum ingin mengeluarkan biaya"
        : `Maksimal ${formatRupiah(input.budget)}`
    }`,
  ];

  // Respect zero-budget or no affordable package
  const sortedAffordable = [...activePackages]
    .filter((pkg) => pkg.is_active && pkg.price <= input.budget)
    .sort((a, b) => a.price - b.price);

  if (input.budget === 0 || sortedAffordable.length === 0) {
    return {
      primary_priority,
      daily_allocation,
      recommended_package: null,
      recommendation_reason:
        input.budget === 0
          ? "Kamu memilih untuk belum mengeluarkan biaya saat ini. Kamu tetap bisa memulai persiapan terarah dengan rencana belajar gratis 7 hari."
          : "Belum ada paket berbayar yang sesuai dengan batas budget yang kamu pilih, sehingga kami menyiapkan alternatif persiapan gratis.",
      contributing_factors,
    };
  }

  // Determine the minimum suitable tier (never auto-upsell to max budget)
  let targetSlug: "basic" | "intensive" | "premium" = "basic";

  if (
    input.preparation_period === "lebih_2_bulan" &&
    input.daily_study_minutes >= 90 &&
    input.experience === "sedang_aktif"
  ) {
    targetSlug = "premium";
  } else if (
    (input.preparation_period === "2_4_minggu" ||
      input.preparation_period === "1_2_bulan" ||
      input.preparation_period === "lebih_2_bulan") &&
    (input.daily_study_minutes >= 60 || input.experience === "pernah_mengikuti")
  ) {
    targetSlug = "intensive";
  }

  const findBySlug = (slug: string) =>
    sortedAffordable.find((pkg) => pkg.slug === slug);

  let selected: TryoutPackage | undefined;
  if (targetSlug === "premium") {
    selected =
      findBySlug("premium") ??
      findBySlug("intensive") ??
      sortedAffordable[0];
  } else if (targetSlug === "intensive") {
    selected = findBySlug("intensive") ?? sortedAffordable[0];
  } else {
    selected = findBySlug("basic") ?? sortedAffordable[0];
  }

  const recommendation_reason =
    selected.slug === "basic"
      ? `Paket ${selected.name} (${formatRupiah(
          selected.price
        )}) adalah titik awal paling efisien dan sesuai budget-mu untuk mengenal pola soal CAT sebelum memutuskan latihan lanjutan.`
      : selected.slug === "intensive"
      ? `Paket ${selected.name} (${formatRupiah(
          selected.price
        )}) sesuai dengan durasi persiapan ${PERIOD_LABELS[
          input.preparation_period
        ].toLowerCase()} dan waktu belajarmu (${
          input.daily_study_minutes
        } menit/hari) karena menyediakan analisis detail dan latihan terarah tanpa melebihi budget.`
      : `Paket ${selected.name} (${formatRupiah(
          selected.price
        )}) mendukung jadwal belajarmu yang intensif (${
          input.daily_study_minutes
        } menit/hari) untuk persiapan jangka panjang dengan ${
          selected.tryout_count
        } paket simulasi.`;

  return {
    primary_priority,
    daily_allocation,
    recommended_package: selected,
    recommendation_reason,
    contributing_factors,
  };
}
