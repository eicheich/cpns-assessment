import { ArrowRight } from "lucide-react";

const ILLUSTRATIVE_SCORES = [
  { code: "TWK", label: "Wawasan Kebangsaan", value: 68, isPriority: false },
  { code: "TIU", label: "Intelegensia Umum", value: 52, isPriority: true },
  { code: "TKP", label: "Karakteristik Pribadi", value: 74, isPriority: false },
];

export function Hero() {
  return (
    <section
      id="beranda"
      className="border-b border-[#E2E8F0] bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Editorial Copy & Primary Action */}
        <div className="hero-enter lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
            Persiapan CPNS Lebih Personal
          </p>

          <h1 className="mt-4 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[48px] lg:text-[56px]">
            Persiapan lebih terarah. Langkah lebih percaya diri.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-[1.7] text-[#64748B] sm:text-lg">
            Temukan strategi belajar yang sesuai dengan kebutuhanmu dan
            persiapkan seleksi CPNS dengan simulasi tryout serta rekomendasi
            belajar berbasis AI.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#planner"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <span>Cek Kesiapan Gratis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#paket"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-6 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
            >
              Lihat Paket Tryout
            </a>
          </div>

          <p className="mt-5 text-xs font-medium tracking-wide text-[#64748B]">
            Gratis · Tanpa registrasi · Rekomendasi personal
          </p>
        </div>

        {/* Right: Minimalist Editorial Product Preview */}
        <div className="hero-enter-delayed lg:col-span-6">
          <div
            aria-label="Pratinjau contoh analisis belajar AI LolosASN"
            className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_16px_48px_-16px_rgba(15,23,42,0.08)] sm:p-9"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
              <div>
                <p className="text-xs font-medium text-[#64748B]">
                  AI Study Planner
                </p>
                <h2 className="mt-0.5 text-base font-bold tracking-tight text-[#0F172A]">
                  Pemetaan Fokus Belajar
                </h2>
              </div>
              <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-[11px] font-medium text-[#64748B]">
                Contoh Data Ilustratif
              </span>
            </div>

            <div className="mt-7 space-y-6">
              {ILLUSTRATIVE_SCORES.map((item) => (
                <div key={item.code}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-[#0F172A]">
                        {item.code}
                      </span>
                      <span className="text-xs text-[#64748B]">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      {item.isPriority && (
                        <span className="text-[11px] font-semibold text-[#2563EB]">
                          Prioritas
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#0F172A]">
                        {item.value}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                    <div
                      className={`h-full rounded-full ${
                        item.isPriority ? "bg-[#2563EB]" : "bg-[#94A3B8]"
                      }`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Rekomendasi Utama
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  TIU — Penalaran &amp; Numerik
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Contoh Jadwal 30 Menit/Hari
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F172A] tabular-nums">
                  15 mnt TIU · 10 mnt TWK · 5 mnt TKP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
