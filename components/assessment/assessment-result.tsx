"use client";

import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  RotateCcw,
} from "lucide-react";
import type { AssessmentResponse, TryoutPackage } from "@/types";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/diagnostic";

interface AssessmentResultProps {
  result: AssessmentResponse;
  onSelectPackage: (pkg: TryoutPackage) => void;
  onRetake: () => void;
}

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function AssessmentResult({
  result,
  onSelectPackage,
  onRetake,
}: AssessmentResultProps) {
  const totalMinutes =
    result.daily_allocation.TWK +
    result.daily_allocation.TIU +
    result.daily_allocation.TKP;

  const twkPct = Math.round((result.daily_allocation.TWK / totalMinutes) * 100);
  const tiuPct = Math.round((result.daily_allocation.TIU / totalMinutes) * 100);
  const tkpPct = Math.max(0, 100 - twkPct - tiuPct);

  return (
    <div className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
      {/* Header & Generation Transparency Badge */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {result.generation_method === "ai" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Rekomendasi Personal Berbasis AI
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]">
                <Info className="h-3.5 w-3.5" aria-hidden="true" />
                Rekomendasi Sistem Standar (Fallback)
              </span>
            )}
            <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-medium text-[#475569]">
              Prioritas: {result.primary_priority}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold text-[#0F172A]">
            Rencana Persiapan CPNS Personalmu
          </h3>
        </div>

        <button
          type="button"
          onClick={onRetake}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Ulangi Asesmen</span>
        </button>
      </div>

      {/* Self-reported notice */}
      {result.is_self_reported_only && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-[#475569]">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            aria-hidden="true"
          />
          <p>
            Rekomendasi ini disusun berdasarkan informasi preferensi yang kamu
            pilih sendiri (tanpa kuis diagnostik) dan tidak menampilkan skor
            peluang kelulusan.
          </p>
        </div>
      )}

      {/* Optional Diagnostic Summary */}
      {result.diagnostic_scores && (
        <div className="rounded-xl border border-[#DBEAFE] bg-[#F8FAFC] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Sinyal Kuis Diagnostik Singkat
            </h4>
            <span className="rounded-md bg-[#DBEAFE] px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
              {result.diagnostic_scores.total_correct} dari{" "}
              {result.diagnostic_scores.total_questions} tepat
            </span>
          </div>
          <p className="mt-1 text-xs text-[#64748B]">
            {result.diagnostic_scores.note}
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            {DIAGNOSTIC_QUESTIONS.map((q) => {
              const isCorrect =
                q.id === "twk"
                  ? result.diagnostic_scores?.twk_correct
                  : q.id === "tiu"
                  ? result.diagnostic_scores?.tiu_correct
                  : result.diagnostic_scores?.tkp_correct;
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A]">
                      {q.category}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        isCorrect ? "text-[#16A34A]" : "text-[#D97706]"
                      }`}
                    >
                      {isCorrect ? "Tepat" : "Perlu Pendalaman"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Profile, Priority & Daily Allocation */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Profil Persiapanmu
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              {result.study_plan.profile_summary}
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
            <h4 className="text-sm font-bold text-[#0F172A]">
              Prioritas &amp; Strategi Belajar
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              {result.study_plan.learning_priority_explanation}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
              {result.study_plan.study_strategy}
            </p>
          </div>
        </div>

        {/* Daily Study Allocation + Recommended Package */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <h4 className="text-sm font-bold text-[#0F172A]">
                  Alokasi Belajar Harian
                </h4>
              </div>
              <span className="text-xs font-semibold text-[#64748B]">
                Total {totalMinutes} menit/hari
              </span>
            </div>

            {/* Proportional Bar */}
            <div
              aria-hidden="true"
              className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
            >
              <div
                className="bg-[#2563EB]"
                style={{ width: `${twkPct}%` }}
                title={`TWK ${result.daily_allocation.TWK} menit`}
              />
              <div
                className="bg-[#D97706]"
                style={{ width: `${tiuPct}%` }}
                title={`TIU ${result.daily_allocation.TIU} menit`}
              />
              <div
                className="bg-[#16A34A]"
                style={{ width: `${tkpPct}%` }}
                title={`TKP ${result.daily_allocation.TKP} menit`}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                <p className="text-xs font-semibold text-[#2563EB]">TWK</p>
                <p className="mt-0.5 text-base font-bold text-[#0F172A]">
                  {result.daily_allocation.TWK} mnt
                </p>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                <p className="text-xs font-semibold text-[#D97706]">TIU</p>
                <p className="mt-0.5 text-base font-bold text-[#0F172A]">
                  {result.daily_allocation.TIU} mnt
                </p>
              </div>
              <div className="rounded-lg bg-[#F8FAFC] p-2.5">
                <p className="text-xs font-semibold text-[#16A34A]">TKP</p>
                <p className="mt-0.5 text-base font-bold text-[#0F172A]">
                  {result.daily_allocation.TKP} mnt
                </p>
              </div>
            </div>
          </div>

          {/* Package Recommendation Box */}
          {result.recommended_package ? (
            <div className="rounded-xl border-2 border-[#2563EB] bg-[#EFF6FF]/60 p-4 sm:p-5">
              <span className="inline-block rounded-md bg-[#2563EB] px-2.5 py-0.5 text-xs font-semibold text-white">
                Rekomendasi Paket Paling Efisien
              </span>
              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <h4 className="text-xl font-extrabold text-[#0F172A]">
                  Paket {result.recommended_package.name}
                </h4>
                <p className="text-lg font-extrabold text-[#2563EB]">
                  {formatRupiah(result.recommended_package.price)}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {result.study_plan.recommendation_explanation}
              </p>
              <button
                type="button"
                onClick={() =>
                  result.recommended_package &&
                  onSelectPackage(result.recommended_package)
                }
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
              >
                <span>Pilih Paket {result.recommended_package.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-[#16A34A]/40 bg-[#F0FDF4] p-4 sm:p-5">
              <span className="inline-block rounded-md bg-[#16A34A] px-2.5 py-0.5 text-xs font-semibold text-white">
                Rencana Persiapan Gratis
              </span>
              <h4 className="mt-2.5 text-lg font-bold text-[#0F172A]">
                Mulai Belajar Tanpa Biaya
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {result.study_plan.recommendation_explanation}
              </p>
              <a
                href="#paket"
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                Lihat Daftar Paket Kapan Saja
              </a>
            </div>
          )}
        </div>
      </div>

      {/* 7-Day Study Plan */}
      <div>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
          <h4 className="text-base font-bold text-[#0F172A]">
            Rencana Belajar 7 Hari
          </h4>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {result.study_plan.weekly_plan.map((item) => (
            <div
              key={item.day}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0F172A]">
                    Hari {item.day}
                  </span>
                  <span className="rounded bg-[#DBEAFE] px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                    {item.focus}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {item.activity}
                </p>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#64748B]">
                Durasi: {item.duration_minutes} menit
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Free Alternative & Transparency Factors */}
      <div className="grid gap-4 border-t border-[#E2E8F0] pt-5 md:grid-cols-2">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <BookOpen className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
            <span>Alternatif Persiapan Gratis</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
            {result.study_plan.free_alternative}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-sm font-bold text-[#0F172A]">
            Faktor Penentu Rekomendasi
          </p>
          <ul className="mt-1.5 space-y-1 text-xs text-[#475569]">
            {result.contributing_factors.map((factor) => (
              <li key={factor}>• {factor}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#64748B]">
        {result.study_plan.disclaimer}
      </p>
    </div>
  );
}
