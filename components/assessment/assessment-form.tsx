"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import type {
  AssessmentInput,
  AssessmentResponse,
  BudgetOption,
  DailyStudyMinutes,
  DiagnosticAnswers,
  ExperienceLevel,
  LearningPriority,
  PreparationPeriod,
} from "@/types";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/diagnostic";
import { AssessmentProgress } from "./assessment-progress";

interface AssessmentFormProps {
  onSuccess: (result: AssessmentResponse) => void;
}

const EXPERIENCE_OPTIONS: {
  value: ExperienceLevel;
  label: string;
  helper: string;
}[] = [
  {
    value: "belum_pernah",
    label: "Belum pernah",
    helper: "Baru mulai mengenal struktur SKD CPNS (TWK, TIU, TKP).",
  },
  {
    value: "pernah_mengikuti",
    label: "Pernah mengikuti seleksi",
    helper: "Sudah memahami alur ujian CAT dan ingin memperbaiki hasil.",
  },
  {
    value: "sedang_aktif",
    label: "Sedang aktif mempersiapkan seleksi",
    helper: "Sudah mulai belajar mandiri dan butuh latihan lebih terarah.",
  },
];

const PRIORITY_OPTIONS: {
  value: LearningPriority;
  label: string;
  helper: string;
}[] = [
  {
    value: "TWK",
    label: "TWK — Tes Wawasan Kebangsaan",
    helper: "Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI, dan sejarah.",
  },
  {
    value: "TIU",
    label: "TIU — Tes Intelegensia Umum",
    helper: "Kemampuan verbal, numerik, deret, dan penalaran logis.",
  },
  {
    value: "TKP",
    label: "TKP — Tes Karakteristik Pribadi",
    helper: "Pelayanan publik, jejaring kerja, integritas, dan profesionalisme.",
  },
  {
    value: "belum_tahu",
    label: "Belum mengetahui kelemahan saya",
    helper: "Sistem akan menyarankan pembagian belajar awal yang seimbang.",
  },
];

const DAILY_TIME_OPTIONS: {
  value: DailyStudyMinutes;
  label: string;
  helper: string;
}[] = [
  { value: 15, label: "15 menit", helper: "Cocok untuk jadwal kerja padat." },
  { value: 30, label: "30 menit", helper: "Cukup untuk 1 topik fokus harian." },
  { value: 60, label: "60 menit", helper: "Ideal untuk latihan + pembahasan." },
  { value: 90, label: "90 menit", helper: "Sesi intensif lintas subtes." },
];

const PERIOD_OPTIONS: {
  value: PreparationPeriod;
  label: string;
  helper: string;
}[] = [
  {
    value: "kurang_2_minggu",
    label: "Kurang dari 2 minggu",
    helper: "Fokus pada pengenalan pola soal utama.",
  },
  {
    value: "2_4_minggu",
    label: "2–4 minggu",
    helper: "Cukup untuk memperbaiki kelemahan spesifik.",
  },
  {
    value: "1_2_bulan",
    label: "1–2 bulan",
    helper: "Waktu ideal untuk latihan terstruktur bertahap.",
  },
  {
    value: "lebih_2_bulan",
    label: "Lebih dari 2 bulan",
    helper: "Persiapan jangka panjang dengan evaluasi berkala.",
  },
];

const BUDGET_OPTIONS: {
  value: BudgetOption;
  label: string;
  helper: string;
}[] = [
  {
    value: 0,
    label: "Belum ingin mengeluarkan biaya",
    helper: "Dapatkan rencana belajar gratis 7 hari tanpa tekanan.",
  },
  {
    value: 30000,
    label: "Maksimal Rp30.000",
    helper: "Cocok untuk paket pengenalan dasar.",
  },
  {
    value: 60000,
    label: "Maksimal Rp60.000",
    helper: "Mencakup paket latihan menengah.",
  },
  {
    value: 100000,
    label: "Maksimal Rp100.000",
    helper: "Terbuka untuk semua opsi yang paling sesuai kebutuhan.",
  },
];

const TOTAL_STEPS = 6;

export function AssessmentForm({ onSuccess }: AssessmentFormProps) {
  const [step, setStep] = useState(1);
  const [experience, setExperience] = useState<ExperienceLevel | null>(null);
  const [learningPriority, setLearningPriority] =
    useState<LearningPriority | null>(null);
  const [dailyMinutes, setDailyMinutes] = useState<DailyStudyMinutes | null>(
    null
  );
  const [preparationPeriod, setPreparationPeriod] =
    useState<PreparationPeriod | null>(null);
  const [budget, setBudget] = useState<BudgetOption | null>(null);
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<DiagnosticAnswers>(
    {}
  );

  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stepTitles = [
    "Pengalaman CPNS",
    "Prioritas Materi",
    "Waktu Belajar Harian",
    "Target Waktu Persiapan",
    "Preferensi Budget",
    "Kuis Diagnostik Singkat (Opsional)",
  ];

  function validateCurrentStep(): boolean {
    setValidationError(null);
    if (step === 1 && !experience) {
      setValidationError("Pilih salah satu pengalaman seleksi CPNS.");
      return false;
    }
    if (step === 2 && !learningPriority) {
      setValidationError("Pilih materi yang paling menantang bagimu.");
      return false;
    }
    if (step === 3 && !dailyMinutes) {
      setValidationError("Pilih durasi waktu belajar harianmu.");
      return false;
    }
    if (step === 4 && !preparationPeriod) {
      setValidationError("Pilih target waktu persiapanmu.");
      return false;
    }
    if (step === 5 && budget === null) {
      setValidationError("Pilih preferensi budget tryoutmu.");
      return false;
    }
    return true;
  }

  function handleNext() {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(TOTAL_STEPS, prev + 1));
  }

  function handleBack() {
    setValidationError(null);
    setSubmitError(null);
    setStep((prev) => Math.max(1, prev - 1));
  }

  async function submitAssessment(includeDiagnostic: boolean) {
    if (isSubmitting) return;
    if (!experience || !learningPriority || !dailyMinutes || !preparationPeriod || budget === null) {
      setValidationError("Mohon lengkapi seluruh pertanyaan asesmen.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setValidationError(null);

    const payload: AssessmentInput = {
      experience,
      learning_priority: learningPriority,
      daily_study_minutes: dailyMinutes,
      preparation_period: preparationPeriod,
      budget,
      ...(includeDiagnostic &&
      (diagnosticAnswers.twk || diagnosticAnswers.tiu || diagnosticAnswers.tkp)
        ? { diagnostic_answers: diagnosticAnswers }
        : {}),
    };

    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data?.error || "Gagal memproses rekomendasi. Silakan coba lagi."
        );
      }

      onSuccess(data as AssessmentResponse);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Terjadi kendala koneksi. Silakan coba beberapa saat lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitting) {
    return (
      <div
        aria-live="polite"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <Loader2
            className="h-5 w-5 animate-spin text-[#2563EB]"
            aria-hidden="true"
          />
          <div>
            <p className="text-base font-bold text-[#0F172A]">
              Menyusun rekomendasi belajarmu...
            </p>
            <p className="text-sm text-[#64748B]">
              Menghitung alokasi waktu harian, memilih paket yang sesuai budget,
              dan menyiapkan jadwal 7 hari.
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="h-20 animate-pulse rounded-xl bg-[#F1F5F9]" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-28 animate-pulse rounded-xl bg-[#F1F5F9]" />
            <div className="h-28 animate-pulse rounded-xl bg-[#F1F5F9]" />
          </div>
          <div className="h-36 animate-pulse rounded-xl bg-[#F1F5F9]" />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
      <AssessmentProgress
        currentStep={step}
        totalSteps={TOTAL_STEPS}
        stepTitle={stepTitles[step - 1]}
      />

      {step === 1 && (
        <fieldset>
          <legend className="text-xl font-bold text-[#0F172A]">
            Apakah kamu pernah mengikuti seleksi CPNS?
          </legend>
          <div className="mt-4 grid gap-3">
            {EXPERIENCE_OPTIONS.map((opt) => {
              const selected = experience === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setExperience(opt.value);
                    setValidationError(null);
                  }}
                  className={`flex min-h-[64px] items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-[#0F172A]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {opt.helper}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend className="text-xl font-bold text-[#0F172A]">
            Materi apa yang menurutmu paling menantang?
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {PRIORITY_OPTIONS.map((opt) => {
              const selected = learningPriority === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setLearningPriority(opt.value);
                    setValidationError(null);
                  }}
                  className={`flex min-h-[76px] items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-[#0F172A]">
                      {opt.label}
                    </p>
                    <p className="mt-1 text-sm text-[#64748B]">{opt.helper}</p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset>
          <legend className="text-xl font-bold text-[#0F172A]">
            Berapa lama waktu yang bisa kamu luangkan setiap hari?
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {DAILY_TIME_OPTIONS.map((opt) => {
              const selected = dailyMinutes === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setDailyMinutes(opt.value);
                    setValidationError(null);
                  }}
                  className={`flex min-h-[72px] items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-[#0F172A]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {opt.helper}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 4 && (
        <fieldset>
          <legend className="text-xl font-bold text-[#0F172A]">
            Berapa lama target waktu persiapanmu?
          </legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {PERIOD_OPTIONS.map((opt) => {
              const selected = preparationPeriod === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setPreparationPeriod(opt.value);
                    setValidationError(null);
                  }}
                  className={`flex min-h-[72px] items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-[#0F172A]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {opt.helper}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 5 && (
        <fieldset>
          <legend className="text-xl font-bold text-[#0F172A]">
            Berapa budget yang kamu siapkan untuk tryout?
          </legend>
          <p className="mt-1 text-sm text-[#64748B]">
            Kami tidak akan merekomendasikan paket di atas budget-mu, dan tetap
            menyediakan rencana belajar gratis jika diperlukan.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {BUDGET_OPTIONS.map((opt) => {
              const selected = budget === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setBudget(opt.value);
                    setValidationError(null);
                  }}
                  className={`flex min-h-[76px] items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#2563EB] bg-[#EFF6FF] ring-1 ring-[#2563EB]"
                      : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <p className="text-base font-semibold text-[#0F172A]">
                      {opt.label}
                    </p>
                    <p className="mt-0.5 text-sm text-[#64748B]">
                      {opt.helper}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] bg-white"
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 6 && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl font-bold text-[#0F172A]">
              Kuis Diagnostik Singkat (Opsional)
            </h3>
            <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#475569]">
              3 Soal • TWK, TIU, TKP
            </span>
          </div>
          <p className="mt-1.5 text-sm text-[#64748B]">
            Jawab 3 soal singkat ini untuk memberi sinyal awal tambahan, atau
            langsung lewati untuk melihat rekomendasimu.
          </p>

          <div className="mt-5 space-y-5">
            {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                  Soal {idx + 1} • {q.category}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {q.question}
                </p>
                <div className="mt-3 grid gap-2">
                  {q.options.map((opt) => {
                    const selected = diagnosticAnswers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() =>
                          setDiagnosticAnswers((prev) => ({
                            ...prev,
                            [q.id]: opt.id,
                          }))
                        }
                        className={`flex min-h-[44px] items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          selected
                            ? "border-[#2563EB] bg-white font-medium text-[#0F172A] ring-1 ring-[#2563EB]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1]"
                        }`}
                      >
                        <span>
                          <span className="mr-2 font-semibold uppercase text-[#64748B]">
                            {opt.id}.
                          </span>
                          {opt.label}
                        </span>
                        {selected && (
                          <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {validationError && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-[#FDE68A] bg-[#FEF3C7] px-4 py-2.5 text-sm font-medium text-[#92400E]"
        >
          {validationError}
        </p>
      )}

      {submitError && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <p className="font-semibold">Gagal membuat rekomendasi</p>
          <p className="mt-0.5">{submitError}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <ShieldCheck
                className="h-4 w-4 text-[#16A34A]"
                aria-hidden="true"
              />
              <span>Anonim • Tanpa login atau NIK</span>
            </div>
          )}
        </div>

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            <span>Lanjut</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => submitAssessment(false)}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
            >
              Lewati &amp; Lihat Rekomendasi
            </button>
            <button
              type="button"
              onClick={() => submitAssessment(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <span>Kirim &amp; Lihat Rekomendasi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
