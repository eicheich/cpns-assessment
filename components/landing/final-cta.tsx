import { ArrowUpRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DBEAFE] bg-[#0F172A] px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#93C5FD]">
                Siap Memulai?
              </p>
              <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[36px]">
                Mulai langkah pertamamu menuju persiapan CPNS yang lebih
                terarah.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Butuh kurang dari 2 menit untuk mendapatkan alokasi belajar
                harian dan rekomendasi paket yang sesuai dengan budget-mu.
              </p>
            </div>
            <a
              href="#planner"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-base font-semibold text-white transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <span>Cek Kesiapan Gratis</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
