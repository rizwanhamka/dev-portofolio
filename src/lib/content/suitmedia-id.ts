import type { Block } from "./projects";

export const suitmediaIdContent: {
  summary: string;
  outcomes: string[];
  story: Block[];
} = {
  summary:
    "Platform daftar artikel editorial dengan design system tiga lapis, header adaptif saat scroll, banner miring siap-CMS dengan efek parallax, pagination tersinkron URL, dan BFF proxy yang tervalidasi",
  outcomes: [
    "Sistem token CSS tiga lapis selaras dengan tipografi Inter Variable dan palet #FF6700 milik Suitmedia",
    "BFF proxy /api/ideas dengan validasi Zod, proyeksi payload (~91% lebih kecil), cache SWR 60s/300s, rate limiting, dan header CSP",
    "State URL tahan-refresh (?page, ?size, ?sort) dengan auto-clamp halaman out-of-bounds dan kartu WebP 3:2 lazy-loaded",
  ],
  story: [
    {
      type: "chapter",
      label: "Design system",
      title: "Mulai dari situs asli pakai Font Ninja, bukan menebak token",
      body: [
        "Sebelum menulis komponen apa pun, saya mengaudit halaman live `suitmedia.com/ideas` menggunakan **Font Ninja** dan inspeksi DOM. Hasilnya memastikan brand memakai ==Inter (Variable, Medium & SemiBold)== untuk navigasi dan kontrol, dipadukan dengan oranye utama #FF6700 dan permukaan netral (#F9F9F9, #F2F2F2, #E5E7EB), sedangkan tanggal dan judul kartu editorial pada soal memakai ==Roboto Condensed==.",
        "Temuan tersebut saya tuangkan ke dalam **sistem variabel CSS tiga lapis** (primitive palette, semantic tokens, dan component radii/shadows) di `tokens.css`, lalu memasang `site-logo.webp` resmi serta **64×64** `icon.png` / `favicon.ico` agar identitas visual konsisten di seluruh viewport.",
      ],
      takeaway: "Nilai untuk HR & tim: Seluruh warna, radius, dan shadow terpusat di tokens.css—bukan hardcoded—sehingga mudah di-scale ke halaman Suitmedia lain.",
    },
    {
      type: "gallery",
      title: "Inspeksi Font Ninja di suitmedia.com/ideas",
      caption: "Audit tipografi langsung yang memastikan penggunaan Inter Variable (Medium & SemiBold) di halaman produksi Suitmedia Ideas",
      shots: [
        { src: "/gallery/suitmedia-fontninja.webp", label: "Font Ninja di suitmedia.com/ideas", frame: "plain" },
      ],
    },
    {
      type: "chapter",
      label: "Audit upstream & fallback",
      title: "Menangani media upstream 403 dengan Real-ESRGAN dan WebP",
      body: [
        "Seluruh data artikel (==274 artikel live==, judul, tanggal, slug, metadata pagination, dan pengurutan) diambil langsung dari `https://suitmedia-backend.suitdev.com/api/ideas`. Namun saat mengaudit URL `small_image` dan `medium_image` pada `assets.suitdev.com`, server CloudFront/S3 mengembalikan ==HTTP 403 AccessDenied XML==.",
        "Alih-alih menampilkan ikon gambar rusak atau kotak abu-abu kosong, `IdeaCard` tetap **mencoba URL API asli terlebih dahulu** dan otomatis beralih lewat `onError` ke tangkapan layar referensi yang sudah di-upscale dengan **Real-ESRGAN** dan dikompresi ke **WebP**. Jika akses publik S3 Suitmedia dibuka kembali, thumbnail API langsung tampil otomatis tanpa ubah kode.",
      ],
      takeaway: "Nilai untuk HR & tim: Menginvestigasi akar masalah di level HTTP/S3, bukan sekadar hardcode data dummy, sembari menjaga tampilan tetap rapi.",
    },
    {
      type: "gallery",
      title: "Alur fallback Real-ESRGAN & WebP",
      caption: "Potongan referensi dari soal yang di-upscale dengan Real-ESRGAN dan dikonversi ke WebP ringan sebagai pengaman media 403",
      shots: [
        { src: "/gallery/suitmedia-fallback.webp", label: "Screenshot di-upscale via Real-ESRGAN ke WebP", frame: "plain" },
      ],
    },
    {
      type: "facts",
      items: [
        { value: "274", label: "Artikel live terpaginasi 10, 20, atau 50 per halaman" },
        { value: "91%", label: "Pengurangan payload lewat proyeksi field di BFF" },
        { value: "60s / 300s", label: "Kebijakan cache-control SWR CDN & browser" },
        { value: "90 req/m", label: "Batas rate-limit per IP pada /api/ideas" },
      ],
    },
    {
      type: "chapter",
      label: "BFF cepat & aman",
      title: "Mengapa Route Handler Next.js dipasang di depan API Laravel",
      body: [
        "Memanggil API upstream langsung dari browser terbentur **batasan CORS** dan mengunduh megabita HTML isi artikel yang tidak terpakai di halaman list. Menempatkan `/api/ideas` di Next.js App Router menyelesaikan keduanya: memvalidasi `page`, `size` (ketat ==10, 20, atau 50==), dan `sort` (`-published_at` atau `published_at`) dengan **Zod**, memangkas field `content` (==payload ~91% lebih kecil==), mengaktifkan cache `stale-while-revalidate`, serta melindungi endpoint dengan **rate limiter sliding-window per IP**.",
      ],
      takeaway: "Nilai untuk HR & tim: Memperlakukan tes frontend layaknya aplikasi produksi—lengkap dengan validasi skema, caching, rate limiting, dan header keamanan CSP.",
    },
    {
      type: "module",
      module: "suitmedia-bff",
      title: "Uji proxy BFF, gerbang Zod, dan proyeksi payload",
      caption: "Ganti ukuran halaman (termasuk 99 tidak valid), urutan sort, clamp halaman, dan mode strip HTML untuk melihat cara /api/ideas bekerja",
    },
    {
      type: "chapter",
      label: "Motion & state URL",
      title: "Header adaptif scroll, banner miring siap-CMS, dan persistensi refresh",
      body: [
        "Header fixed **menghilang saat scroll ke bawah** dan **muncul kembali saat scroll ke atas** dengan ==backdrop blur transparan 85%==. Di bawahnya, banner memakai **SVG wedge overlay** untuk potongan miring sehingga editor CMS bisa mengganti gambar apa pun tanpa mengedit aset, dipadukan dengan parallax `translate3d` murni (==+0.60y gambar vs -0.25y teks==) dan dukungan `prefers-reduced-motion`.",
        "Setiap perubahan filter, sort, dan halaman disinkronkan ke parameter URL (`?page`, `?size`, `?sort`) sehingga me-refresh browser **tidak pernah mengembalikan posisi ke awal**, dan halaman di luar batas (seperti `?page=99&size=50`) **otomatis ter-clamp** ke halaman valid terakhir.",
      ],
      takeaway: "Nilai untuk HR & tim: Tanpa layout shift, tanpa celah putih saat scroll cepat, dropdown aksesibel via keyboard, dan URL siap dibagikan.",
    },
    {
      type: "module",
      module: "suitmedia-ui",
      title: "Geser scrollY untuk menguji state header dan parallax banner",
      caption: "Mensimulasikan arah scroll, transparansi header, pergeseran parallax gambar/teks (+0.60y / -0.25y), dan kepatuhan reduced-motion",
    },
    {
      type: "list",
      label: "Untuk HR & tech lead",
      title: "Keputusan engineering di balik checklist soal",
      items: [
        { title: "Design system sebelum UI", body: "Token CSS tiga lapis di tokens.css selaras dengan inspeksi Font Ninja tanpa nilai hex hardcoded di komponen" },
        { title: "Header keamanan & validasi input", body: "Content-Security-Policy, X-Frame-Options: DENY, X-Content-Type-Options: nosniff, Referrer-Policy, validasi Zod, dan rate limiting IP" },
        { title: "Media tangguh & optimasi WebP", body: "Rasio aspek 3:2 seragam, loading=\"lazy\", ellipsis 3 baris, dan fallback WebP Real-ESRGAN saat S3 upstream mengembalikan 403" },
        { title: "Kontrol aksesibel custom", body: "Mengganti panah ganda select bawaan browser dengan PillSelect yang mendukung navigasi keyboard (ArrowUp, ArrowDown, Escape)" },
      ],
    },
    {
      type: "code",
      label: "Bukti visual & kode",
      title: "Jawaban visual dan potongan kode untuk seluruh poin soal (1–5)",
      files: [
        {
          id: "header",
          number: "01",
          title: "Header",
          status: "done",
          statusLabel: "Selesai",
          bullets: [
            {
              requirement: "Fixed position: menghilang saat scroll ke bawah, muncul kembali saat scroll ke atas dengan background sedikit transparan",
              visualAnswer: "Scroll listener memantau delta Y; header bergeser keluar (-translate-y-full) saat scroll turun dan muncul kembali dengan bg-[var(--color-header-transparent)] + backdrop-blur-sm saat scroll naik.",
            },
            {
              requirement: "Active state menu sesuai halaman yang sedang dikunjungi",
              visualAnswer: "usePathname() mencocokkan rute /work, /about, /services, /ideas (serta /), /careers, dan /contact dengan garis bawah putih pada menu aktif.",
            },
          ],
          path: "src/components/layout/SiteHeader.tsx",
          code: `if (currentY <= 72) setIsVisible(true);
else if (delta > 6) setIsVisible(false);
else if (delta < -6) setIsVisible(true);

const bgClass = isScrolled
  ? "bg-[var(--color-header-transparent)] backdrop-blur-sm"
  : "bg-[var(--color-header-solid)]";`,
        },
        {
          id: "banner",
          number: "02",
          title: "Banner",
          status: "done",
          statusLabel: "Selesai",
          bullets: [
            {
              requirement: "Gambar siap di-update lewat CMS tanpa perlu edit gambar untuk menghasilkan area miring di bagian bawah",
              visualAnswer: "URL gambar diatur di src/config/banner.ts; SVG <polygon points=\"0,100 100,0 100,100\" /> membentuk potongan miring putih di atas gambar apa pun.",
            },
            {
              requirement: "Efek parallax antara gambar dan teks saat scroll",
              visualAnswer: "requestAnimationFrame menggerakkan translate3d murni (+0.60y pada gambar, -0.25y pada teks) dan menghormati prefers-reduced-motion.",
            },
          ],
          path: "src/components/ideas/IdeasBanner.tsx",
          code: `const y = Math.max(0, window.scrollY);
imageRef.current.style.transform = \`translate3d(0, \${y * 0.6}px, 0)\`;
textRef.current.style.transform = \`translate3d(0, \${-y * 0.25}px, 0)\`;

<svg viewBox="0 0 100 100" preserveAspectRatio="none">
  <polygon points="0,100 100,0 100,100" fill="#ffffff" />
</svg>`,
        },
        {
          id: "list",
          number: "03",
          title: "Daftar Artikel",
          status: "done",
          statusLabel: "Selesai",
          bullets: [
            {
              requirement: "Sort (Terbaru/Terlama saja), Show per page [10, 20, 50], status urutan item, dan tahan refresh",
              visualAnswer: "Kontrol PillSelect menyinkronkan ?page, ?size, dan ?sort ke URL sehingga refresh mempertahankan posisi persis; halaman out-of-bounds otomatis di-clamp.",
            },
            {
              requirement: "Rasio thumbnail konsisten, lazy loading, dan title maksimal 3 baris dengan ellipsis",
              visualAnswer: "Semua kartu memakai aspect-[3/2], loading=\"lazy\" + decoding=\"async\", .line-clamp-3-strict, serta fallback WebP Real-ESRGAN saat S3 upstream 403.",
            },
          ],
          path: "src/components/ideas/IdeasListClient.tsx & IdeaCard.tsx",
          code: `const params = new URLSearchParams(searchParams.toString());
params.set("page", String(next.page ?? page));
params.set("size", String(next.size ?? size)); // [10, 20, 50]
params.set("sort", next.sort ?? sort); // -published_at | published_at
router.replace(\`\${pathname}?\${params.toString()}\`, { scroll: false });

<Image src={imgSrc} alt={item.title} fill loading="lazy"
  onError={() => setImgSrc(fallbackImage)} />
<h2 className="line-clamp-3-strict">{item.title}</h2>`,
        },
        {
          id: "api",
          number: "04",
          title: "Proxy API",
          status: "done",
          statusLabel: "Selesai",
          bullets: [
            {
              requirement: "Proxy ke https://suitmedia-backend.suitdev.com/api/ideas dengan page[number], page[size], append[], dan sort",
              visualAnswer: "Route Handler /api/ideas memvalidasi parameter dengan Zod, memangkas HTML content (-91% payload), cache SWR (60s/300s), dan rate limit 90 req/menit.",
            },
          ],
          path: "src/app/api/ideas/route.ts",
          code: `upstreamParams.set("page[number]", String(page));
upstreamParams.set("page[size]", String(size));
upstreamParams.append("append[]", "small_image");
upstreamParams.append("append[]", "medium_image");
upstreamParams.set("sort", sort);

return NextResponse.json({ data: projectedData, meta }, {
  headers: {
    "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
  },
});`,
        },
        {
          id: "deliverable",
          number: "05",
          title: "Deliverable",
          status: "done",
          statusLabel: "Selesai",
          bullets: [
            {
              requirement: "Deploy ke cloud server & share source code ke GitLab repository",
              visualAnswer: "Sudah ter-deploy di Vercel (project-test-ahmad-rizwan.vercel.app & suitmedia-ideas.rizwanworks.site) serta tersimpan di GitLab (gitlab.com/rizwanhamka/project-test-ahmad-rizwan) dengan security headers aktif.",
            },
          ],
          path: "package.json & next.config.ts",
          code: `// URL Deliverable:
// Url repository = gitlab.com/rizwanhamka/project-test-ahmad-rizwan
// Url deployment = project-test-ahmad-rizwan.vercel.app
// Custom domain  = suitmedia-ideas.rizwanworks.site`,
        },
      ],
    },
  ],
};
