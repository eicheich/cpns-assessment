import { ClipboardCheck, Compass, Target } from "lucide-react";

const BENEFITS = [
  {
    icon: ClipboardCheck,
    title: "Simulasi Tryout CAT",
    description:
      "Mengenal pola soal dan format latihan seleksi CPNS agar lebih tenang saat menghadapi ujian sebenarnya.",
  },
  {
    icon: Target,
    title: "Evaluasi Kemampuan",
    description:
      "Memahami materi yang perlu diprioritaskan berdasarkan hasil latihan dan kendala belajar yang kamu hadapi.",
  },
  {
    icon: Compass,
    title: "Rekomendasi Belajar Personal",
    description:
      "Mendapatkan strategi belajar 7 hari yang disusun sesuai waktu luang, pengalaman, dan budget yang tersedia.",
  },
];

export function Benefits() {
  return (
    <section
      id="keunggulan"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">
            Pendekatan Terstruktur
          </p>
          <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[36px]">
            Persiapan CPNS bukan tentang belajar lebih lama, tetapi belajar
            lebih tepat.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E8F0] bg-white p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#64748B]">
          Catatan: Pada versi prototipe ini, fitur aktif utama adalah AI Study
          Planner untuk memetakan strategi belajar dan rekomendasi paket. Modul
          simulasi CAT penuh merupakan bagian dari paket komersial yang
          ditawarkan.
        </p>
      </div>
    </section>
  );
}
