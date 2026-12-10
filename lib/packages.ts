import type { TryoutPackage } from "@/types";
import { getSupabaseServerClient } from "./supabase/server";

/**
 * Reference catalog matching supabase/schema.sql seed data.
 * Used only as a graceful fallback when Supabase credentials are not configured
 * or the database is temporarily unreachable.
 */
export const FALLBACK_PACKAGES: TryoutPackage[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "basic",
    name: "Basic",
    description:
      "Paket awal yang terjangkau untuk mengenal pola soal CAT dan memulai evaluasi mandiri.",
    price: 29000,
    tryout_count: 3,
    access_days: 14,
    features: {
      answer_explanations: true,
      performance_analysis: "Basic",
      targeted_practice: false,
      highlights: [
        "3 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa dasar",
        "Masa akses 14 hari",
      ],
    },
    is_active: true,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "intensive",
    name: "Intensive",
    description:
      "Latihan terstruktur dengan analisis detail dan latihan terarah untuk persiapan lebih matang.",
    price: 59000,
    tryout_count: 8,
    access_days: 30,
    features: {
      answer_explanations: true,
      performance_analysis: "Detailed",
      targeted_practice: true,
      highlights: [
        "8 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa detail per subtes",
        "Latihan terarah TWK, TIU, TKP",
        "Masa akses 30 hari",
      ],
    },
    is_active: true,
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    slug: "premium",
    name: "Premium",
    description:
      "Pendampingan latihan komprehensif dengan bank simulasi terbanyak dan durasi akses terpanjang.",
    price: 99000,
    tryout_count: 15,
    access_days: 60,
    features: {
      answer_explanations: true,
      performance_analysis: "Detailed",
      targeted_practice: true,
      highlights: [
        "15 paket tryout simulasi CAT",
        "Pembahasan jawaban lengkap",
        "Analisis performa detail per subtes",
        "Latihan terarah TWK, TIU, TKP",
        "Masa akses 60 hari",
      ],
    },
    is_active: true,
  },
];

export interface PackagesResult {
  packages: TryoutPackage[];
  source: "supabase" | "fallback";
}

/**
 * Fetches active tryout packages ordered by price ascending.
 * Falls back gracefully to the reference catalog if Supabase is unavailable.
 */
export async function getActivePackages(): Promise<PackagesResult> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return { packages: FALLBACK_PACKAGES, source: "fallback" };
  }

  try {
    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("is_active", true)
      .order("price", { ascending: true });

    if (error || !data || data.length === 0) {
      return { packages: FALLBACK_PACKAGES, source: "fallback" };
    }

    return { packages: data as TryoutPackage[], source: "supabase" };
  } catch {
    return { packages: FALLBACK_PACKAGES, source: "fallback" };
  }
}

export async function getActivePackageById(
  packageId: string
): Promise<{ pkg: TryoutPackage | null; source: "supabase" | "fallback" }> {
  const supabase = getSupabaseServerClient();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("packages")
        .select("*")
        .eq("id", packageId)
        .eq("is_active", true)
        .maybeSingle();

      if (!error && data) {
        return { pkg: data as TryoutPackage, source: "supabase" };
      }
    } catch {
      // Fall through to fallback lookup
    }
  }

  const fallbackMatch =
    FALLBACK_PACKAGES.find((item) => item.id === packageId) ?? null;
  return { pkg: fallbackMatch, source: "fallback" };
}
