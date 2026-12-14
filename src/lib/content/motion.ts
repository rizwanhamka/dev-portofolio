// Motion work, from the Rizwan WORKS! portfolio database (Supabase `works` table).
// Thumbnails live in /public/motion; videos play from YouTube.

export type MotionPiece = {
  slug: string;
  title: string;
  client: string;
  category: "Motion Graphic" | "Video" | "3D";
  year: string;
  tools: string[];
  youtube: string;
  thumb: string;
  note?: string;
};

export const motionClients = ["PIONIR Gadjah Mada", "BEI · KPEI · KSEI", "Sribu x Daya", "OJK", "SMA 5 Yogyakarta", "Liga TRPL", "Humas SV UGM"];

export const motionPieces: MotionPiece[] = [
  {
    slug: "pionir-dday-2026",
    title: "D-Day animation, PIONIR Gadjah Mada 2026",
    client: "PIONIR Gadjah Mada",
    category: "Motion Graphic",
    year: "2026",
    tools: ["After Effects", "Photoshop", "Illustrator"],
    youtube: "x_Kv4dauHxw",
    thumb: "https://i.ytimg.com/vi/x_Kv4dauHxw/maxresdefault.jpg",
    note: "Animated end to end in After Effects, with design assets from the design team",
  },
  {
    slug: "pionir-bumper-2026",
    title: "Bumper PIONIR Gadjah Mada 2026",
    client: "PIONIR Gadjah Mada",
    category: "Motion Graphic",
    year: "2026",
    tools: ["After Effects", "Illustrator"],
    youtube: "1wSsxNVbpnU",
    thumb: "/motion/bumper26.webp",
  },
  {
    slug: "bei-kpei-ksei",
    title: "BEI, KPEI and KSEI animation",
    client: "BEI · KPEI · KSEI",
    category: "Motion Graphic",
    year: "2026",
    tools: ["After Effects"],
    youtube: "E9YvGhKvPP4",
    thumb: "/motion/bei.webp",
  },
  {
    slug: "unreal-ocean",
    title: "Unreal ocean environment",
    client: "Personal",
    category: "3D",
    year: "2025",
    tools: ["Blender", "Unreal Engine"],
    youtube: "Y6JM3gQLeYU",
    thumb: "/motion/unrealocean.webp",
  },
  {
    slug: "pionir-aftermovie-2025",
    title: "After movie, PIONIR Gadjah Mada 2025",
    client: "PIONIR Gadjah Mada",
    category: "Video",
    year: "2025",
    tools: ["After Effects", "Premiere Pro", "DaVinci Resolve", "Blender"],
    youtube: "uq9dm2gVofQ",
    thumb: "https://i.ytimg.com/vi/uq9dm2gVofQ/maxresdefault.jpg",
  },
  {
    slug: "sribu-daya",
    title: "Sribu x Daya animation",
    client: "Sribu x Daya",
    category: "Motion Graphic",
    year: "2025",
    tools: ["After Effects", "Premiere Pro", "Illustrator"],
    youtube: "q6EtMX_sOuM",
    thumb: "/motion/smbc.webp",
  },
  {
    slug: "ojk",
    title: "OJK animation",
    client: "OJK",
    category: "Motion Graphic",
    year: "2025",
    tools: ["After Effects", "Illustrator"],
    youtube: "AVuhcHMfllw",
    thumb: "/motion/ojk.webp",
  },
  {
    slug: "pionir-opening-2025",
    title: "Opening, PIONIR Gadjah Mada (live at GSP)",
    client: "PIONIR Gadjah Mada",
    category: "Video",
    year: "2025",
    tools: ["After Effects"],
    youtube: "m_987sgXQ38",
    thumb: "https://i.ytimg.com/vi/m_987sgXQ38/maxresdefault.jpg",
  },
  {
    slug: "pionir-bumper-2025",
    title: "Bumper PIONIR Gadjah Mada 2025",
    client: "PIONIR Gadjah Mada",
    category: "Motion Graphic",
    year: "2025",
    tools: ["After Effects", "Blender", "Illustrator"],
    youtube: "dG0li3pYtkY",
    thumb: "https://i.ytimg.com/vi/dG0li3pYtkY/maxresdefault.jpg",
  },
  {
    slug: "liga-trpl",
    title: "Bumper Liga TRPL",
    client: "Liga TRPL",
    category: "Motion Graphic",
    year: "2025",
    tools: ["After Effects", "Illustrator"],
    youtube: "vhtzNSP8hDQ",
    thumb: "/motion/ligatrpl.webp",
  },
  {
    slug: "machetar",
    title: "Machetar motion graphic",
    client: "Machetar",
    category: "Motion Graphic",
    year: "",
    tools: ["After Effects"],
    youtube: "WBhQMJGVtFY",
    thumb: "/motion/machetar.webp",
  },
  {
    slug: "sma5-tutup-tahun",
    title: "Year-end teaser, SMA 5 Yogyakarta",
    client: "SMA 5 Yogyakarta",
    category: "Motion Graphic",
    year: "2023",
    tools: ["After Effects", "Premiere Pro", "Blender"],
    youtube: "ovzQirAOQZI",
    thumb: "/motion/tutah.webp",
  },
  {
    slug: "tracking-typography",
    title: "Tracking typography music video",
    client: "Personal",
    category: "Video",
    year: "2021",
    tools: ["After Effects", "Premiere Pro"],
    youtube: "izcvXLl226w",
    thumb: "/motion/ttmv.webp",
  },
];
