// Suitmedia Ideas case-study cover, built with the real WebP logo, banner, and card assets at 1280 × 800.

export function SuitmediaScreen() {
  const cards = [
    {
      date: "14 JULY 2023",
      title: "Balanced Scorecard: Pengertian, Manfaat dan Perspektif",
      img: "/gallery/suitmedia-card-phone.webp",
    },
    {
      date: "14 JULY 2023",
      title: "Kenali Tingkatan Influencers berdasarkan Jumlah Followers",
      img: "/gallery/suitmedia-card-camera.webp",
    },
    {
      date: "12 JULY 2023",
      title: "Jangan Asal Pilih Influencer, Berikut Cara Menyusun Strategi",
      img: "/gallery/suitmedia-card-phone.webp",
    },
    {
      date: "10 JULY 2023",
      title: "Digital Marketing Funnel untuk Pertumbuhan Bisnis Berkelanjutan",
      img: "/gallery/suitmedia-card-camera.webp",
    },
    {
      date: "08 JULY 2023",
      title: "Mengukur Efektivitas Kampanye Konten dengan Matriks yang Tepat",
      img: "/gallery/suitmedia-card-phone.webp",
    },
    {
      date: "05 JULY 2023",
      title: "Design System untuk Tim Produk Multi-Platform",
      img: "/gallery/suitmedia-card-camera.webp",
    },
    {
      date: "02 JULY 2023",
      title: "Optimasi Core Web Vitals pada Aplikasi Next.js Modern",
      img: "/gallery/suitmedia-card-phone.webp",
    },
    {
      date: "28 JUNE 2023",
      title: "Arsitektur BFF Proxy untuk Keamanan dan Kecepatan API",
      img: "/gallery/suitmedia-card-camera.webp",
    },
  ];

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-white font-sans text-[#1f2937]">
      {/* Fixed Orange Header with real Suitmedia logo */}
      <div className="flex h-[58px] shrink-0 items-center justify-between bg-[#ff6700] px-14 text-white">
        <img
          src="/gallery/suitmedia-logo.webp"
          alt="Suitmedia"
          className="h-7 w-auto brightness-0 invert"
        />
        <div className="flex items-center gap-6 text-[13px] font-normal">
          <span className="opacity-90">Work</span>
          <span className="opacity-90">About</span>
          <span className="opacity-90">Services</span>
          <span className="relative py-1.5 font-medium">
            Ideas
            <span className="absolute right-0 bottom-0 left-0 h-[2.5px] rounded-full bg-white" />
          </span>
          <span className="opacity-90">Careers</span>
          <span className="opacity-90">Contact</span>
        </div>
      </div>

      {/* Slanted Banner with real Suitmedia sketch asset */}
      <div className="relative flex h-[230px] shrink-0 flex-col items-center justify-center overflow-hidden bg-[#404347] text-white">
        <img
          src="/gallery/suitmedia-banner.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative z-10 pb-6 text-center">
          <div className="text-[34px] font-medium tracking-tight">Ideas</div>
          <div className="mt-1 text-[13px] text-white/90">Where all our great things begin</div>
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 z-20 h-[56px] w-full" aria-hidden>
          <polygon points="0,100 100,0 100,100" fill="#ffffff" />
        </svg>
      </div>

      {/* Controls & Grid */}
      <div className="flex-1 px-14 pt-4">
        <div className="mb-4 flex items-center justify-between text-[12px] text-[#4b5563]">
          <span>Showing 1 - 10 of 274</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <span>Show per page:</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d1d5db] px-3 py-1 font-medium text-[#111827]">
                10
                <svg width="10" height="10" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span>Sort by:</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d1d5db] px-3 py-1 font-medium text-[#111827]">
                Newest
                <svg width="10" height="10" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {cards.map((c) => (
            <div key={c.title} className="overflow-hidden rounded-[6px] border border-[#e5e7eb] bg-white shadow-sm">
              <img src={c.img} alt="" className="h-[92px] w-full object-cover object-center" />
              <div className="p-3">
                <div className="text-[9px] font-medium tracking-wide text-[#9ca3af] uppercase">{c.date}</div>
                <div className="mt-1 line-clamp-2 text-[11px] leading-[1.35] font-semibold text-[#1f2937]">{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
