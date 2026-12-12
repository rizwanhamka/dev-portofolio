// Phishing Detector web app, rebuilt from phising-detector-ugm.vercel.app. Design size 1280 × 800.

export function PhishingScreen() {
  const steps = ["Membaca susunan URL", "Memeriksa sertifikat HTTPS", "Mencari domain di DNS", "Menghitung peluang phishing"];
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#f5f7fb] px-14 font-sans text-[#0f172a]">
      <div className="flex h-[72px] w-full items-center gap-3">
        <div className="grid size-9 place-items-center rounded-xl bg-[#0f172a]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
            <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
          </svg>
        </div>
        <span className="text-[17px] font-semibold">Phishing Detector</span>
      </div>
      <div className="mt-4 text-[15px] text-black/50">Belum yakin link-nya aman?</div>
      <div className="mt-2 text-[44px] leading-[48px] font-semibold tracking-[-0.02em]">Kita bantu periksa</div>
      <div className="mt-8 flex h-14 w-[720px] items-center gap-3 rounded-2xl bg-white px-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] ring-1 ring-black/[0.06]">
        <span className="flex-1 font-mono text-[15px] text-black/70">http://secure-login-bca.verify-akun.xyz/update</span>
        <span className="inline-flex h-10 items-center rounded-xl bg-[#0f172a] px-5 text-[15px] font-medium text-white">Periksa link</span>
      </div>
      <div className="mt-8 grid w-[720px] grid-cols-[1fr_260px] gap-6">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-black/[0.06]">
          <div className="text-[14px] font-medium">Puffi selesai memeriksa</div>
          {steps.map((s) => (
            <div key={s} className="mt-3 flex items-center gap-3 text-[14px] text-black/70">
              <span className="grid size-5 place-items-center rounded-full bg-[#ecfdf3] text-[11px] text-[#16a34a]">✓</span>
              {s}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 ring-1 ring-black/[0.06]">
          <svg viewBox="0 0 120 70" className="w-[170px]">
            <path d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="#eceef2" strokeWidth="10" strokeLinecap="round" />
            <path d="M10 60 A50 50 0 0 1 104 38" fill="none" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <div className="-mt-6 text-[34px] font-semibold tabular-nums">94%</div>
          <div className="text-[13px] font-medium text-[#dc2626]">Mencurigakan</div>
        </div>
      </div>
      <div className="mt-6 w-[720px] rounded-2xl bg-white p-6 ring-1 ring-black/[0.06]">
        <div className="text-[14px] font-medium">Kenapa mencurigakan</div>
        {[
          ["Tanpa HTTPS", "Halaman dikirim lewat HTTP biasa"],
          ["Tanda hubung di domain", "secure-login-bca meniru nama bank"],
          ["Domain .xyz", "Sering dipakai kampanye phishing"],
        ].map(([t, d]) => (
          <div key={t} className="mt-3 flex items-center justify-between border-t border-black/[0.05] pt-3 text-[14px]">
            <span>{t}</span>
            <span className="text-black/50">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
