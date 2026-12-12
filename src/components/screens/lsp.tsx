// LSP UGM portal, an illustrative rebuild. Design size 1280 × 800.
// TODO(real): swap for real screenshots of lsp.ugm.ac.id pages you built.

const UGM = "#0b2c5f";

export type LspPage = "home" | "skema" | "jadwal";

const SKEMA = [
  ["Junior Web Developer", "SKM.62.WEB.01", "12 unit kompetensi"],
  ["Data Analyst", "SKM.62.DAT.04", "9 unit kompetensi"],
  ["Desainer Grafis Muda", "SKM.74.DSG.02", "10 unit kompetensi"],
  ["Network Administrator", "SKM.62.NET.03", "11 unit kompetensi"],
  ["Junior Mobile Programmer", "SKM.62.MOB.02", "12 unit kompetensi"],
  ["Asisten Peneliti", "SKM.72.RES.01", "8 unit kompetensi"],
];

export function LspScreen({ page = "home" }: { page?: LspPage }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#f7f8fa] font-sans text-[#0f172a]">
      <div className="flex h-[72px] shrink-0 items-center gap-10 bg-white px-14 shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-lg text-[13px] font-semibold text-white" style={{ background: UGM }}>
            LSP
          </div>
          <div className="leading-tight">
            <div className="text-[15px] font-semibold">LSP UGM</div>
            <div className="text-[11px] text-black/50">Lembaga Sertifikasi Profesi</div>
          </div>
        </div>
        <div className="ml-auto flex gap-7 text-[14px] text-black/60">
          {(["Beranda", "Skema", "Jadwal", "Asesor", "Kontak"] as const).map((l) => (
            <span key={l} className={(page === "home" && l === "Beranda") || (page === "skema" && l === "Skema") || (page === "jadwal" && l === "Jadwal") ? "font-medium text-black" : ""}>
              {l}
            </span>
          ))}
        </div>
        <span className="inline-flex h-10 items-center rounded-lg px-5 text-[14px] font-medium text-white" style={{ background: UGM }}>
          Daftar uji
        </span>
      </div>

      {page === "home" && (
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-14 px-14">
          <div>
            <div className="text-[14px] text-black/50">Universitas Gadjah Mada</div>
            <h1 className="mt-3 text-[52px] leading-[56px] font-semibold tracking-[-0.02em]">Sertifikasi kompetensi yang diakui industri</h1>
            <p className="mt-5 max-w-[480px] text-[17px] leading-[27px] text-black/60">Uji kompetensi berbasis skema BNSP untuk mahasiswa, alumni dan profesional.</p>
            <div className="mt-8 flex gap-3">
              <span className="inline-flex h-11 items-center rounded-lg px-6 text-[15px] font-medium text-white" style={{ background: UGM }}>
                Lihat skema
              </span>
              <span className="inline-flex h-11 items-center rounded-lg bg-white px-6 text-[15px] ring-1 ring-black/10">Alur sertifikasi</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {SKEMA.slice(0, 4).map(([t, code]) => (
              <div key={t} className="rounded-xl bg-white p-5 ring-1 ring-black/[0.06]">
                <div className="font-mono text-[11px] text-black/40">{code}</div>
                <div className="mt-6 text-[16px] font-medium">{t}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "skema" && (
        <div className="flex-1 px-14 pt-10">
          <h1 className="text-[36px] font-semibold tracking-[-0.02em]">Skema sertifikasi</h1>
          <div className="mt-6 overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.06]">
            {SKEMA.map(([t, code, u], i) => (
              <div key={t} className={`flex h-14 items-center gap-6 px-6 text-[15px] ${i ? "border-t border-black/[0.05]" : ""}`}>
                <span className="w-40 font-mono text-[12px] text-black/45">{code}</span>
                <span className="flex-1 font-medium">{t}</span>
                <span className="text-black/50">{u}</span>
                <span className="text-[14px]" style={{ color: UGM }}>
                  Detail
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === "jadwal" && (
        <div className="flex-1 px-14 pt-10">
          <h1 className="text-[36px] font-semibold tracking-[-0.02em]">Jadwal uji kompetensi</h1>
          <div className="mt-6 grid grid-cols-3 gap-5">
            {[
              ["14 Jan 2027", "Junior Web Developer", "TUK Sekolah Vokasi", "18 kursi"],
              ["21 Jan 2027", "Data Analyst", "TUK Fakultas MIPA", "12 kursi"],
              ["28 Jan 2027", "Desainer Grafis Muda", "TUK Sekolah Vokasi", "20 kursi"],
            ].map(([d, t, place, seats]) => (
              <div key={t} className="rounded-xl bg-white p-6 ring-1 ring-black/[0.06]">
                <div className="text-[13px] text-black/50">{d}</div>
                <div className="mt-2 text-[18px] font-medium">{t}</div>
                <div className="mt-6 text-[13px] text-black/55">{place}</div>
                <div className="mt-1 text-[13px]" style={{ color: UGM }}>
                  {seats} tersisa
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
