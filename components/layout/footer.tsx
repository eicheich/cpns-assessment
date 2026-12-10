export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-[#0F172A]">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 17L10 12L14 15L19 7"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="19" cy="7" r="2" fill="currentColor" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight">
                Lolos<span className="text-[#2563EB]">ASN</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#64748B]">
              Platform persiapan seleksi CPNS yang membantu calon peserta
              memetakan prioritas belajar TWK, TIU, dan TKP secara terarah,
              terukur, dan sesuai anggaran.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#0F172A]">Navigasi</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#64748B]">
              <li>
                <a href="#beranda" className="hover:text-[#0F172A]">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-[#0F172A]">
                  Keunggulan
                </a>
              </li>
              <li>
                <a href="#planner" className="hover:text-[#0F172A]">
                  AI Study Planner
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-[#0F172A]">
                  Paket Tryout
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#0F172A]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Transparansi AI
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                Penentuan harga dan kelayakan paket dihitung oleh logika sistem
                berdasarkan katalog terverifikasi. AI hanya menyusun narasi dan
                rencana belajar 7 hari.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">Privasi</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                Asesmen bersifat anonim tanpa meminta NIK, dokumen pribadi, atau
                nama lengkap. Email hanya diminta jika kamu mencatat minat
                pemesanan paket.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E8F0] pt-6">
          <p className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-xs leading-relaxed text-[#64748B]">
            LolosASN merupakan platform persiapan independen dan tidak
            berafiliasi dengan BKN atau instansi pemerintah. Rekomendasi AI
            bersifat edukatif dan tidak menjamin kelulusan seleksi CPNS.
          </p>
          <p className="mt-4 text-xs text-[#64748B]">
            © 2026 LolosASN. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
