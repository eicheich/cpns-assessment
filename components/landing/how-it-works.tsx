const STEPS = [
  {
    number: "01",
    title: "Kenali kebutuhanmu.",
    description:
      "Jawab 5 pertanyaan singkat mengenai pengalaman, materi tersulit, waktu harian, dan budget belajarmu.",
  },
  {
    number: "02",
    title: "Dapatkan rekomendasi personal.",
    description:
      "Sistem memetakan prioritas TWK/TIU/TKP, menyusun jadwal belajar 7 hari, dan memilihkan opsi paling efisien.",
  },
  {
    number: "03",
    title: "Pilih paket dan mulai persiapan.",
    description:
      "Lanjutkan dengan paket tryout yang sesuai budget atau jalankan rencana belajar gratis tanpa tekanan.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#2563EB]">Cara Kerja</p>
          <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[36px]">
            Tiga langkah sederhana sebelum memilih paket belajar.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-[#E2E8F0] bg-white p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF6FF] text-sm font-bold text-[#2563EB]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
