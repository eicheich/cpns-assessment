"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Info, Loader2, X } from "lucide-react";
import type { OrderResponse, TryoutPackage } from "@/types";

interface CheckoutModalProps {
  selectedPackage: TryoutPackage | null;
  assessmentId: string | null;
  onClose: () => void;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CheckoutModal({
  selectedPackage,
  assessmentId,
  onClose,
}: CheckoutModalProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderResponse | null>(null);

  useEffect(() => {
    if (!selectedPackage) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPackage, onClose]);

  if (!selectedPackage) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPackage || isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email wajib diisi untuk mencatat minat pemesanan.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Format email tidak valid. Contoh: nama@email.com");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package_id: selectedPackage.id,
          assessment_id: assessmentId,
          email: trimmedEmail,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data?.error || "Gagal mencatat minat pemesanan. Silakan coba lagi."
        );
      }

      setOrderResult(data as OrderResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat mengirim data."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Konfirmasi Minat Paket
            </p>
            <h3
              id="checkout-modal-title"
              className="mt-1 text-xl font-bold text-[#0F172A]"
            >
              Paket {selectedPackage.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pemesanan"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {orderResult ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#16A34A]/30 bg-[#F0FDF4] p-4">
              <div className="flex items-center gap-2 text-[#16A34A]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <p className="text-base font-bold">{orderResult.message}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#166534]">
                Paket <span className="font-semibold">{orderResult.package_name}</span>{" "}
                ({formatRupiah(orderResult.amount)}) telah dicatat dengan status{" "}
                <span className="font-semibold">{orderResult.status}</span>.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#64748B]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <p>
                Ini adalah checkout demonstrasi. Tidak ada pembayaran, kartu
                kredit, atau tagihan yang diproses.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-[#64748B]">
                  Total Estimasi
                </span>
                <span className="text-xl font-extrabold text-[#0F172A]">
                  {formatRupiah(selectedPackage.price)}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
                {(selectedPackage.features?.highlights ?? []).slice(0, 4).map(
                  (benefit) => (
                    <li key={benefit} className="flex items-center gap-2">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#16A34A]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <label
                htmlFor="checkout-email"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Alamat Email
              </label>
              <input
                id="checkout-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="nama@email.com"
                className="mt-1.5 h-11 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
              {error && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {error}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#64748B]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <p>
                Simulasi pencatatan minat pemesanan (demo). Tidak ada data kartu
                kredit atau pembayaran nyata yang diproses.
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Menyimpan minat...</span>
                </>
              ) : (
                <span>Lanjutkan Pemesanan</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
