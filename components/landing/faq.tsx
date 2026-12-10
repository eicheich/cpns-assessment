"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    question: "Apa itu LolosASN?",
    answer:
      "LolosASN adalah platform persiapan seleksi CPNS independen yang membantu calon peserta memetakan prioritas belajar TWK, TIU, dan TKP melalui AI Study Planner serta menyediakan paket latihan tryout terstruktur.",
  },
  {
    question: "Bagaimana cara mengikuti tryout?",
    answer:
      "Pada prototipe MVP ini, kamu dapat mencoba AI Study Planner secara langsung dan mencatat minat pemesanan pada paket tryout yang tersedia. Pengiriman penuh simulasi CAT berada di luar cakupan prototipe saat ini.",
  },
  {
    question: "Apa saja materi yang tersedia?",
    answer:
      "Fokus materi mencakup tiga subtes utama Seleksi Kompetensi Dasar (SKD) CPNS: Tes Wawasan Kebangsaan (TWK), Tes Intelegensia Umum (TIU), dan Tes Karakteristik Pribadi (TKP).",
  },
  {
    question: "Bagaimana AI memberikan rekomendasi belajar?",
    answer:
      "Sistem menggabungkan logika terstruktur (untuk menghitung alokasi menit harian dan kecocokan budget paket) dengan model AI generatif yang menyusun strategi belajar serta rencana 7 hari dalam bahasa yang mudah dipahami.",
  },
  {
    question: "Apakah rekomendasi AI menjamin kelulusan CPNS?",
    answer:
      "Tidak. Rekomendasi AI bersifat edukatif sebagai panduan menyusun kebiasaan belajar yang lebih terarah. Kelulusan CPNS sepenuhnya bergantung pada hasil ujian resmi dan kesiapan masing-masing peserta.",
  },
  {
    question: "Apakah saya harus membuat akun?",
    answer:
      "Tidak perlu. Kamu bisa mengisi asesmen AI Study Planner secara anonim tanpa login. Alamat email hanya diminta jika kamu ingin mencatat minat pemesanan paket.",
  },
  {
    question: "Bagaimana cara memilih paket yang sesuai?",
    answer:
      "Gunakan AI Study Planner terlebih dahulu agar sistem merekomendasikan paket dengan harga terendah yang tetap mencukupi kebutuhanmu, atau bandingkan fitur Basic, Intensive, dan Premium langsung di bagian Paket Tryout.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#2563EB]">FAQ</p>
            <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[36px]">
              Pertanyaan yang sering diajukan.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              Informasi transparan mengenai cara kerja rekomendasi AI, privasi
              data, serta cakupan fitur pada prototipe LolosASN.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-[#E2E8F0] bg-white"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#2563EB]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="border-t border-[#E2E8F0] px-5 py-4 text-sm leading-relaxed text-[#64748B]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
