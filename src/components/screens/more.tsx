// Remaining cover screens. Design size 1280 × 800.
// Private projects show illustrative UI with sample data, never client data.

/* IDMC chatbot, Pemda DIY ------------------------------------------------------ */
export function IdmcScreen() {
  return (
    <div className="grid h-full w-full grid-cols-[280px_1fr] bg-white font-sans text-[#0f172a]">
      <div className="flex flex-col border-r border-black/[0.06] bg-[#f7f8f6] p-5">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-xl bg-[#14532d] text-[13px] font-semibold text-white">DIY</div>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold">Asisten IDMC</div>
            <div className="text-[11px] text-black/50">Pemda DIY</div>
          </div>
        </div>
        <div className="mt-8 text-[12px] text-black/45">Percakapan</div>
        {["Syarat izin usaha mikro", "Jam layanan Mal Pelayanan", "Cara cek status KTP"].map((t, i) => (
          <div key={t} className={`mt-1 rounded-lg px-3 py-2 text-[14px] ${i === 0 ? "bg-white ring-1 ring-black/[0.06]" : "text-black/60"}`}>
            {t}
          </div>
        ))}
      </div>
      <div className="flex flex-col px-16 pt-10">
        <div className="ml-auto max-w-[520px] rounded-2xl rounded-br-md bg-[#14532d] px-5 py-3 text-[15px] text-white">Apa saja syarat izin usaha mikro di Jogja?</div>
        <div className="mt-6 max-w-[640px] rounded-2xl rounded-bl-md bg-[#f4f5f3] px-5 py-4 text-[15px] leading-[24px]">
          Izin usaha mikro diurus lewat OSS dengan NIK dan alamat usaha. Untuk usaha di DIY, Dinas Penanaman Modal dan PTSP membantu jika ada kendala.
          <div className="mt-4 flex gap-2">
            {["dpmptsp.jogjaprov.go.id", "oss.go.id"].map((s, i) => (
              <span key={s} className="inline-flex h-7 items-center gap-2 rounded-full bg-white px-3 text-[12px] ring-1 ring-black/[0.06]">
                <span className="font-mono text-black/40">{i + 1}</span>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["Berapa lama prosesnya?", "Apakah gratis?", "Lokasi Mal Pelayanan Publik"].map((q) => (
            <span key={q} className="inline-flex h-9 items-center rounded-full px-4 text-[14px] text-[#14532d] ring-1 ring-[#14532d]/25">
              {q}
            </span>
          ))}
        </div>
        <div className="mt-auto mb-8 flex h-14 items-center rounded-2xl bg-white px-5 text-[15px] text-black/40 ring-1 ring-black/10">
          Tanya tentang layanan Pemda DIY
          <span className="ml-auto grid size-9 place-items-center rounded-xl bg-[#14532d] text-white">↑</span>
        </div>
      </div>
    </div>
  );
}

/* Yayasan Matholi'ul Huda --------------------------------------------------------- */
export function YayasanScreen() {
  // Real theme colours from the Laravel build: one per unit, same templates
  const G = "#016630";
  const UNITS = [
    ["TK", "#9f0712"],
    ["SD", "#894b00"],
    ["SMP", "#193cb8"],
    ["SMA", "#6e11b0"],
  ];
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f8fafc] font-sans text-[#14201a]">
      <div className="flex h-[80px] items-center gap-8 px-14 text-white" style={{ background: G }}>
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-white/20" />
          <div className="text-[20px]">
            <span className="font-bold tracking-[0.02em]">YAYASAN</span> Matholi&apos;ul Huda
          </div>
        </div>
        <div className="ml-auto flex gap-8 text-[15px]">
          {["Home", "Kepengurusan", "Program", "Galeri", "Berita"].map((l, i) => (
            <span key={l} className={i === 0 ? "border-b-2 border-white pb-1" : "opacity-90"}>
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="px-14 pt-16">
        <div className="text-[14px] text-black/50">Lembaga pendidikan terpadu</div>
        <h1 className="mt-3 max-w-[620px] text-[52px] leading-[58px] font-semibold tracking-[-0.02em]">Dari TK sampai SMA, dalam satu yayasan</h1>
        <div className="mt-8 flex gap-3">
          <span className="inline-flex h-11 items-center rounded-full px-6 text-[15px] font-medium text-white" style={{ background: G }}>
            Program aktif
          </span>
          <span className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[15px] ring-1 ring-black/10">Berita terkini</span>
        </div>
        <div className="mt-14 grid w-[660px] grid-cols-4 gap-4">
          {UNITS.map(([t, c]) => (
            <div key={t} className="overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.06]">
              <div className="h-14" style={{ background: c }} />
              <div className="p-4">
                <div className="text-[15px] font-semibold">{t}</div>
                <div className="text-[12px] text-black/50">Matholi&apos;ul Huda</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Android app */}
      <div className="absolute top-[110px] right-[120px] h-[600px] w-[300px] rounded-[44px] bg-[#111] p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]">
        <div className="h-full w-full overflow-hidden rounded-[34px] bg-white">
          <div className="px-5 pt-8 text-white" style={{ background: G, height: 170 }}>
            <div className="text-[12px] opacity-70">Assalamu&apos;alaikum</div>
            <div className="mt-1 text-[20px] font-semibold">Wali santri</div>
            <div className="mt-5 rounded-xl bg-white/15 p-3 text-[12px]">Status PPDB: berkas diverifikasi</div>
          </div>
          <div className="p-5">
            <div className="text-[13px] font-medium">Berita terbaru</div>
            {["Wisuda tahfidz angkatan 12", "Jadwal libur semester", "Lomba kaligrafi tingkat kabupaten"].map((n) => (
              <div key={n} className="mt-3 flex gap-3">
                <div className="size-12 shrink-0 rounded-lg bg-[#e7efe9]" />
                <div className="text-[13px] leading-[18px]">{n}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Chiffon Wonosari Krumpul ---------------------------------------------------------- */
export function ChiffonScreen() {
  // Layout of fe-tokoroti's branch dashboard: Materialize sidebar, orange hero card, stat cards
  const menu = ["Dashboard", "Produk Cabang", "Histori Transaksi", "Export Laba Rugi"];
  return (
    <div className="grid h-full w-full grid-cols-[240px_1fr] bg-[#f7f7f9] font-sans text-[#433c50]">
      <div className="bg-white p-5 shadow-[0_0_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3 px-2">
          <div className="size-8 rounded-lg" style={{ background: "linear-gradient(135deg,#ff9800,#ff6f00)" }} />
          <div className="text-[18px] font-semibold">Toko Roti</div>
        </div>
        <div className="mt-8 flex flex-col gap-1 text-[15px]">
          {menu.map((l, i) => (
            <span key={l} className={`rounded-lg px-4 py-2.5 ${i === 0 ? "text-white" : "text-[#433c50]/70"}`} style={i === 0 ? { background: "linear-gradient(72deg,#ff6f00,#ffa726)" } : undefined}>
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="p-8">
        <div className="relative overflow-hidden rounded-[24px] p-8 text-white" style={{ background: "linear-gradient(135deg,#ff9800,#ff6f00)" }}>
          <div className="absolute -top-10 -right-10 size-44 rounded-full bg-white/10" />
          <span className="rounded-full bg-white/15 px-3 py-1 text-[12px]">Branch Management System</span>
          <div className="mt-4 text-[30px] font-bold">Welcome Back 👋</div>
          <div className="mt-1 text-[15px] opacity-75">Monitor branch performance, sales, and expenses in real time.</div>
          <div className="absolute top-10 right-10 flex gap-10 text-center">
            {[
              ["14", "Products"],
              ["382", "Sold"],
              ["Rp 2,4 jt", "Expenses"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="text-[26px] font-bold">{v}</div>
                <div className="text-[12px] opacity-75">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-5">
          {[
            ["Branch Products", "14", "#ff9800,#ff6f00"],
            ["Product History", "382", "#4caf50,#2e7d32"],
            ["Expense History", "96", "#2196f3,#1565c0"],
          ].map(([l, v, g]) => (
            <div key={l} className="flex items-center justify-between rounded-[20px] bg-white p-6">
              <div>
                <div className="text-[13px] text-[#6c757d]">{l}</div>
                <div className="mt-2 text-[30px] font-bold">{v}</div>
              </div>
              <div className="size-[58px] rounded-2xl" style={{ background: `linear-gradient(135deg,${g})` }} />
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-[18px] bg-white p-6">
          <div className="text-[16px] font-semibold">Histori produk terbaru</div>
          {[
            ["Chiffon Cokelat", "Pesanan", "Pagi", "12", "Rp 777.600"],
            ["Chiffon Pandan", "Retail", "Pagi", "9", "Rp 585.000"],
            ["Roti Sobek", "Retail", "Siang", "18", "Rp 504.000"],
          ].map((r) => (
            <div key={r[0]} className="mt-3 grid grid-cols-[1.6fr_1fr_1fr_0.6fr_1fr] border-t border-black/5 pt-3 text-[14px]">
              {r.map((c, i) => (
                <span key={i} className={i === 4 ? "text-right font-medium" : ""}>
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Silaboe UGM ------------------------------------------------------------------------ */
export function SilaboeScreen() {
  const rooms = ["Lab RPL 1", "Lab RPL 2", "Ruang Sidang", "Studio Multimedia", "Lab Jaringan"];
  const hours = ["08", "09", "10", "11", "12", "13", "14", "15", "16"];
  const bookings = [
    { r: 0, s: 0, e: 2, t: "Praktikum Basis Data", tone: "#e6ecfb" },
    { r: 0, s: 5, e: 7, t: "Workshop Laravel", tone: "#fbe9d0" },
    { r: 1, s: 1, e: 4, t: "Asistensi PBO", tone: "#e6ecfb" },
    { r: 2, s: 3, e: 5, t: "Sidang TA · Pending", tone: "#f1f1f3" },
    { r: 3, s: 0, e: 3, t: "Shooting profil prodi", tone: "#e3f4ea" },
    { r: 4, s: 4, e: 8, t: "Lomba CTF internal", tone: "#e6ecfb" },
  ];
  return (
    <div className="flex h-full w-full flex-col bg-white font-sans text-[#0f172a]">
      <div className="flex h-[64px] items-center gap-6 border-b border-black/[0.06] px-8">
        <span className="text-[16px] font-semibold">Silaboe</span>
        <span className="text-[13px] text-black/45">DTEDI SV UGM</span>
        <div className="ml-6 flex gap-5 text-[14px] text-black/55">
          <span className="font-medium text-black">Jadwal ruang</span>
          <span>Aset</span>
          <span>Peminjaman saya</span>
          <span>Persetujuan · 4</span>
        </div>
        <span className="ml-auto inline-flex h-9 items-center rounded-lg bg-[#0b2c5f] px-4 text-[14px] text-white">Ajukan peminjaman</span>
      </div>
      <div className="flex-1 p-8">
        <div className="flex items-baseline justify-between">
          <div className="text-[24px] font-semibold">Senin, 18 Januari 2027</div>
          <div className="text-[13px] text-black/50">5 ruang · 6 peminjaman</div>
        </div>
        <div className="mt-6 grid grid-cols-[180px_1fr]">
          <div />
          <div className="grid grid-cols-9 font-mono text-[11px] text-black/40">
            {hours.map((h) => (
              <span key={h}>{h}:00</span>
            ))}
          </div>
          {rooms.map((room, r) => (
            <div key={room} className="contents">
              <div className="flex h-16 items-center border-t border-black/[0.05] text-[14px]">{room}</div>
              <div className="relative h-16 border-t border-black/[0.05]">
                {bookings
                  .filter((b) => b.r === r)
                  .map((b) => (
                    <div
                      key={b.t}
                      className="absolute top-2 bottom-2 flex items-center rounded-lg px-3 text-[13px]"
                      style={{ left: `${(b.s / 9) * 100}%`, width: `${((b.e - b.s) / 9) * 100}%`, background: b.tone }}
                    >
                      {b.t}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Library platform: Grafana-style observability ----------------------------------------- */
export function LibraryScreen() {
  const line = (seed: number, amp: number) =>
    Array.from({ length: 40 }, (_, i) => {
      const y = 50 + Math.sin(i / 6 + seed) * amp + Math.sin(i / 1.7 + seed * 2) * (amp / 4);
      return `${(i / 39) * 100},${y}`;
    }).join(" ");
  return (
    <div className="flex h-full w-full flex-col bg-[#f6f7f9] font-sans text-[#111827]">
      <div className="flex h-[56px] items-center gap-4 border-b border-black/[0.06] bg-white px-6">
        <span className="text-[15px] font-semibold">library-platform</span>
        <span className="text-[13px] text-black/45">Production · last 1h</span>
        <div className="ml-auto flex items-center gap-2 text-[13px]">
          {["lint", "test", "build", "push", "deploy"].map((s) => (
            <span key={s} className="inline-flex h-7 items-center gap-1.5 rounded-md bg-[#ecfdf3] px-2.5 text-[#15803d]">
              <span className="size-1.5 rounded-full bg-[#16a34a]" />
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-4 grid-rows-[120px_1fr_1fr] gap-4 p-6">
        {[
          ["Requests / s", "42.6"],
          ["p95 latency", "118 ms"],
          ["Error rate", "0.12%"],
          ["Containers", "4 / 4 healthy"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-xl bg-white p-4 ring-1 ring-black/[0.06]">
            <div className="text-[12px] text-black/50">{l}</div>
            <div className="mt-3 text-[28px] font-semibold tabular-nums">{v}</div>
          </div>
        ))}
        <div className="col-span-3 row-span-2 rounded-xl bg-white p-5 ring-1 ring-black/[0.06]">
          <div className="text-[14px] font-medium">HTTP latency, p50 and p95</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-4 h-[85%] w-full">
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#000" strokeOpacity="0.06" strokeWidth="0.3" />
            ))}
            <polyline points={line(1, 5)} fill="none" stroke="#2547f4" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            <polyline points={line(4, 3).replace(/,(\d+\.?\d*)/g, (_, y) => `,${Number(y) + 22}`)} fill="none" stroke="#a3a3a3" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="row-span-2 rounded-xl bg-white p-5 font-mono text-[11px] leading-[18px] text-black/60 ring-1 ring-black/[0.06]">
          <div className="mb-2 font-sans text-[14px] font-medium text-black">Logs</div>
          {[
            "200 GET /api/books 18ms",
            "201 POST /api/loans 41ms",
            "200 GET /api/members/88 9ms",
            "422 POST /api/loans 12ms",
            "200 GET /api/books?q=laravel 22ms",
            "204 DELETE /api/loans/31 15ms",
            "200 GET /api/health 2ms",
          ].map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* SATU SEHAT: Swagger page --------------------------------------------------------------- */
export function SatuSehatScreen() {
  const eps = [
    ["POST", "/oauth/token", "Get an access token (client credentials)"],
    ["GET", "/fhir/Patient", "Search a patient by NIK"],
    ["GET", "/fhir/Patient/{id}", "Read one patient"],
    ["POST", "/fhir/Encounter", "Create an encounter"],
    ["GET", "/fhir/Encounter/{id}", "Read one encounter"],
    ["GET", "/health", "Service health"],
  ];
  const tone: Record<string, string> = { GET: "#16a34a", POST: "#2547f4" };
  return (
    <div className="h-full w-full bg-white p-14 font-sans text-[#111827]">
      <div className="flex items-baseline gap-4">
        <div className="text-[34px] font-semibold tracking-[-0.02em]">SATU SEHAT bridge API</div>
        <span className="rounded-md bg-[#f4f4f5] px-2 py-1 font-mono text-[12px] text-black/55">OAS 2.0 · v1.0</span>
      </div>
      <div className="mt-2 text-[15px] text-black/50">Flask service for the SATU SEHAT sandbox · FHIR R4 · OAuth2 client credentials</div>
      <div className="mt-10 flex flex-col gap-3">
        {eps.map(([m, p, d], i) => (
          <div key={p + m} className={`flex h-14 items-center gap-5 rounded-xl px-5 ring-1 ${i === 1 ? "bg-[#f6fbf8] ring-[#16a34a]/30" : "ring-black/[0.06]"}`}>
            <span className="w-16 rounded-md py-1 text-center font-mono text-[13px] font-medium text-white" style={{ background: tone[m] }}>
              {m}
            </span>
            <span className="w-64 font-mono text-[15px]">{p}</span>
            <span className="text-[14px] text-black/55">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
