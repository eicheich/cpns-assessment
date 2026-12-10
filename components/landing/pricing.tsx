"use client";

import { Check, Info } from "lucide-react";
import type { TryoutPackage } from "@/types";

interface PricingProps {
  packages: TryoutPackage[];
  recommendedPackageId?: string | null;
  recommendationReason?: string | null;
  onSelectPackage: (pkg: TryoutPackage) => void;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function Pricing({
  packages,
  recommendedPackageId,
  recommendationReason,
  onSelectPackage,
}: PricingProps) {
  return (
    <section
      id="paket"
      className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Paket Tryout</p>
          <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[36px]">
            Investasi kecil untuk persiapan yang lebih terarah.
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            Pilih paket sesuai kebutuhan latihan dan durasi akses. Tidak ada
            tekanan untuk memilih paket termahal.
          </p>
        </div>

        {recommendedPackageId && recommendationReason && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 text-sm text-[#1E3A8A]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Hasil Asesmen AI Study Planner-mu:
              </p>
              <p className="mt-0.5 text-[#1E40AF]">{recommendationReason}</p>
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isRecommended = recommendedPackageId === pkg.id;
            const highlights =
              pkg.features?.highlights && pkg.features.highlights.length > 0
                ? pkg.features.highlights
                : [
                    `${pkg.tryout_count} paket tryout simulasi CAT`,
                    "Pembahasan jawaban lengkap",
                    `Analisis performa ${pkg.features?.performance_analysis ?? "Basic"}`,
                    `Masa akses ${pkg.access_days} hari`,
                  ];

            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  isRecommended
                    ? "border-2 border-[#2563EB] bg-[#EFF6FF]/40 shadow-sm"
                    : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#0F172A]">
                      {pkg.name}
                    </h3>
                    {isRecommended && (
                      <span className="rounded-full bg-[#2563EB] px-3 py-1 text-xs font-semibold text-white">
                        Rekomendasi Untukmu
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {pkg.description}
                  </p>

                  <div className="mt-5 border-b border-[#E2E8F0] pb-5">
                    <p className="text-3xl font-extrabold tracking-tight text-[#0F172A]">
                      {formatRupiah(pkg.price)}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#64748B]">
                      {pkg.tryout_count} tryout • Akses {pkg.access_days} hari
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#475569]">
                    {highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-7 inline-flex h-11 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold transition-all active:scale-[0.98] ${
                    isRecommended
                      ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      : "border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  Pilih Paket {pkg.name}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#64748B]">
          Paket di atas merupakan penawaran komersial yang diusulkan pada tahap
          prototipe. Pemesanan pada halaman ini hanya mencatat minat tanpa
          penagihan atau transaksi pembayaran nyata.
        </p>
      </div>
    </section>
  );
}
