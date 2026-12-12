// BEM KM SV UGM, rebuilt in code from the live site (bemkmsvugm.com). Design size 1280 × 800.
// TODO(real): swap for real screenshots in /public/work/bem-*.webp when available.

const NAVY = "#13294b";
const GOLD = "#f2b705";

export type BemPage = "home" | "vokasipedia" | "aduan";

const NEWS = [
  { date: "19 Apr 2026", tag: "Kelembagaan", title: "Forum Ketua Lembaga: presentasi program kerja dan diskusi antar ormawa" },
  { date: "4 Apr 2026", tag: "Sosmas", title: "Paguyuban SOSMAS SV UGM membahas program sosial lewat FGD" },
  { date: "4 Apr 2026", tag: "Kewirausahaan", title: "Sekolah Kepelatihan Sponsorship dan Kewirausahaan 2026" },
  { date: "8 Mar 2026", tag: "Media", title: "Sekolah Design Internal: 37 staf media belajar Figma" },
];

export function BemScreen({ page = "home" }: { page?: BemPage }) {
  return (
    <div className="flex h-full w-full flex-col bg-white font-sans text-[#0f172a]">
      <nav className="flex h-[72px] shrink-0 items-center gap-10 border-b border-black/[0.06] px-14">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-full" style={{ background: NAVY }}>
            <div className="size-3.5 rotate-45 rounded-[2px]" style={{ background: GOLD }} />
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold">BEM KM SV UGM</div>
            <div className="text-[11px] text-black/50">Kabinet 2026</div>
          </div>
        </div>
        <div className="ml-auto flex gap-7 text-[14px] text-black/60">
          {["Beranda", "Kesekretariatan", "VokasiPedia", "Uni-Vokasi", "Aduan Vokasi", "Galeri"].map((l) => (
            <span
              key={l}
              className={
                (page === "home" && l === "Beranda") || (page === "vokasipedia" && l === "VokasiPedia") || (page === "aduan" && l === "Aduan Vokasi")
                  ? "font-medium text-black"
                  : ""
              }
            >
              {l}
            </span>
          ))}
        </div>
      </nav>

      {page === "home" && (
        <div className="flex flex-1 flex-col">
          <div className="relative flex h-[420px] shrink-0 items-end overflow-hidden px-14 pb-14" style={{ background: NAVY }}>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1280 420" preserveAspectRatio="none" aria-hidden>
              <path d="M760 420 L1280 40 L1280 420 Z" fill="#1b3a6b" />
              <path d="M940 420 L1280 190 L1280 420 Z" fill={GOLD} opacity="0.9" />
              <circle cx="1080" cy="120" r="54" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" />
            </svg>
            <div className="relative max-w-[720px] text-white">
              <div className="mb-5 inline-flex h-7 items-center rounded-full bg-white/10 px-3 text-[13px] text-white/80">Sekolah Vokasi Universitas Gadjah Mada</div>
              <h1 className="text-[52px] leading-[56px] font-semibold tracking-[-0.02em]">Katalisator Perubahan &amp; Ruang Kolaborasi Mahasiswa Vokasi UGM</h1>
              <div className="mt-8 flex gap-3">
                <span className="inline-flex h-11 items-center rounded-full px-6 text-[15px] font-medium" style={{ background: GOLD, color: NAVY }}>
                  Sampaikan aduan
                </span>
                <span className="inline-flex h-11 items-center rounded-full bg-white/10 px-6 text-[15px] text-white">Kenali kabinet</span>
              </div>
            </div>
          </div>
          <div className="px-14 pt-10">
            <div className="mb-5 flex items-baseline justify-between">
              <div className="text-[22px] font-semibold">VokasiPedia</div>
              <div className="text-[14px] text-black/50">Semua artikel</div>
            </div>
            <div className="grid grid-cols-4 gap-5">
              {NEWS.map((n, i) => (
                <div key={n.title}>
                  <div className="mb-3 h-[96px] rounded-xl" style={{ background: i % 2 ? "#e8edf5" : "#fdf3d1" }} />
                  <div className="text-[12px] text-black/50">
                    {n.date} · {n.tag}
                  </div>
                  <div className="mt-1 text-[14px] leading-[20px] font-medium">{n.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {page === "vokasipedia" && (
        <div className="grid flex-1 grid-cols-[1fr_320px] gap-12 px-14 pt-12">
          <div>
            <div className="text-[13px] text-black/50">VokasiPedia</div>
            <h1 className="mt-2 text-[40px] leading-[44px] font-semibold tracking-[-0.02em]">Literasi digital dan kabar kampus</h1>
            <div className="mt-8 h-[260px] rounded-2xl" style={{ background: "#e8edf5" }} />
            <div className="mt-6 text-[13px] text-black/50">19 Apr 2026 · Kelembagaan</div>
            <div className="mt-2 text-[24px] leading-[30px] font-semibold">{NEWS[0].title}</div>
          </div>
          <div className="flex flex-col gap-5 border-l border-black/[0.06] pl-8">
            <div className="text-[14px] font-medium">Artikel pilihan</div>
            {NEWS.slice(1).map((n) => (
              <div key={n.title} className="flex gap-4">
                <div className="size-16 shrink-0 rounded-lg bg-[#fdf3d1]" />
                <div>
                  <div className="text-[12px] text-black/50">{n.date}</div>
                  <div className="text-[14px] leading-[20px] font-medium">{n.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "aduan" && (
        <div className="grid flex-1 grid-cols-[1fr_440px] gap-14 px-14 pt-12">
          <div>
            <div className="text-[13px] text-black/50">Aduan Vokasi</div>
            <h1 className="mt-2 text-[40px] leading-[44px] font-semibold tracking-[-0.02em]">Ada yang tidak beres di kampus? Laporkan, kami kawal</h1>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                ["Layanan mahasiswa", "Akademik, fasilitas, administrasi"],
                ["Survei kepuasan", "Nilai layanan BEM tiap semester"],
                ["Laporan ketidaknyamanan", "Rahasia, ditangani tim khusus"],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border border-black/[0.08] p-5">
                  <div className="text-[15px] font-medium">{t}</div>
                  <div className="mt-1 text-[13px] text-black/50">{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-black/[0.08] p-7">
            <div className="text-[16px] font-medium">Buat aduan</div>
            {["Kategori", "Judul aduan", "Lokasi"].map((f) => (
              <div key={f} className="mt-4">
                <div className="text-[12px] text-black/60">{f}</div>
                <div className="mt-1 h-10 rounded-lg bg-[#f4f5f7]" />
              </div>
            ))}
            <div className="mt-4 text-[12px] text-black/60">Ceritakan</div>
            <div className="mt-1 h-24 rounded-lg bg-[#f4f5f7]" />
            <div className="mt-5 flex h-11 items-center justify-center rounded-full text-[15px] font-medium text-white" style={{ background: NAVY }}>
              Kirim aduan
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
