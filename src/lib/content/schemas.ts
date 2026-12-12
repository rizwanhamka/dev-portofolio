// Database schemas for the ERD explorers. Table and column names follow each
// project's domain; rows are sample data, never real people.
// TODO(real): align column names with the actual migrations if they differ.

export type Column = { name: string; type: string; pk?: boolean; fk?: string; note?: string };
export type Table = {
  name: string;
  x: number;
  y: number;
  columns: Column[];
  rows: Record<string, string | number | null>[];
  query?: { sql: string; result: Record<string, string | number>[] };
};
export type Schema = { engine: string; tables: Table[] };

export const SCHEMAS: Record<string, Schema> = {
  bem: {
    engine: "PostgreSQL · Supabase, RLS on every table",
    tables: [
      {
        name: "profiles",
        x: 20,
        y: 20,
        columns: [
          { name: "id", type: "uuid", pk: true, note: "= auth.users.id" },
          { name: "email", type: "text" },
          { name: "username", type: "text" },
          { name: "role", type: "text", note: "super_admin · admin · editor" },
          { name: "division", type: "text" },
        ],
        rows: [
          { id: "1f0c…", email: "bemkm.sv@ugm.ac.id", username: "superadmin", role: "super_admin", division: null },
          { id: "8a21…", email: "editor@…", username: "medinfo-01", role: "editor", division: "Medinfo" },
        ],
      },
      {
        name: "articles",
        x: 270,
        y: 0,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "slug", type: "text" },
          { name: "title", type: "text" },
          { name: "category_id", type: "uuid", fk: "article_categories.id" },
          { name: "created_by", type: "uuid", fk: "profiles.id", note: "RLS: editors own theirs" },
          { name: "thumbnail_url", type: "text", note: "ImageKit" },
          { name: "divisions", type: "jsonb" },
          { name: "featured", type: "bool" },
          { name: "published", type: "bool" },
          { name: "deleted_at", type: "timestamptz", note: "soft delete" },
        ],
        rows: [
          { slug: "forum-ketua-lembaga", title: "Forum Ketua Lembaga", featured: "true", published: "true", deleted_at: null },
          { slug: "sekolah-design-internal", title: "Sekolah Design Internal", featured: "false", published: "true", deleted_at: null },
        ],
        query: {
          sql: "-- what an editor's session can update\nupdate articles set title = 'x'\nwhere id = $1;\n-- policy: created_by = auth.uid() or is_admin()",
          result: [{ rows_affected: 0, reason: "row belongs to another editor" }],
        },
      },
      {
        name: "article_categories",
        x: 520,
        y: 0,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "name", type: "text" },
          { name: "slug", type: "text" },
        ],
        rows: [{ name: "Kelembagaan", slug: "kelembagaan" }],
      },
      {
        name: "cabinets",
        x: 520,
        y: 150,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "slug", type: "text" },
          { name: "name", type: "text" },
          { name: "year", type: "int" },
          { name: "vision", type: "text" },
          { name: "mission", type: "text[]" },
          { name: "video_url", type: "text" },
          { name: "active", type: "bool" },
        ],
        rows: [{ slug: "pijar-resonansi", name: "Pijar Resonansi", year: 2026, active: "true" }],
      },
      {
        name: "cabinet_reports",
        x: 520,
        y: 330,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "cabinet_id", type: "uuid", fk: "cabinets.id" },
          { name: "type", type: "text", note: "mid_year · end_year" },
          { name: "file_url", type: "text", note: "PDF ≤ 10 MB" },
        ],
        rows: [{ type: "mid_year", file_url: "/bem-km-sv/reports/lpj-tengah-2026.pdf" }],
      },
      {
        name: "aduan_links",
        x: 20,
        y: 210,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "type", type: "text" },
          { name: "title", type: "text" },
          { name: "form_url", type: "text" },
          { name: "button_label", type: "text" },
          { name: "sort_order", type: "int" },
          { name: "active", type: "bool" },
        ],
        rows: [
          { type: "survey", title: "Survei Kepuasan Mahasiswa", button_label: "Form belum tersedia", active: "true" },
          { type: "aduan", title: "Aduan & Aspirasi Mahasiswa", button_label: "Form belum tersedia", active: "true" },
        ],
      },
      {
        name: "activity_logs",
        x: 270,
        y: 300,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "actor_id", type: "uuid", fk: "profiles.id" },
          { name: "action", type: "text" },
          { name: "entity", type: "text" },
          { name: "created_at", type: "timestamptz" },
        ],
        rows: [{ action: "update", entity: "articles/forum-ketua-lembaga", created_at: "2026-04-19 10:12" }],
      },
    ],
  },
  hana: {
    engine: "PostgreSQL · Supabase, RLS owner_all on every table",
    tables: [
      {
        name: "conversations",
        x: 20,
        y: 20,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "user_id", type: "uuid", note: "auth.uid()" },
          { name: "title", type: "text" },
          { name: "is_archived", type: "bool" },
          { name: "updated_at", type: "timestamptz" },
        ],
        rows: [{ title: "Jadwal minggu UTS", is_archived: "false", updated_at: "2026-12-11 21:04" }],
      },
      {
        name: "messages",
        x: 20,
        y: 200,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "conversation_id", type: "uuid", fk: "conversations.id" },
          { name: "role", type: "text", note: "user · model" },
          { name: "content", type: "text" },
        ],
        rows: [{ role: "user", content: "besok kuliah apa aja?" }],
      },
      {
        name: "memories",
        x: 270,
        y: 0,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "content", type: "text" },
          { name: "category", type: "text", note: "umum · kuliah · preferensi · orang · keuangan · tugas" },
          { name: "importance", type: "smallint", note: "1..5" },
          { name: "is_active", type: "bool" },
          { name: "source_conversation_id", type: "uuid", fk: "conversations.id" },
        ],
        rows: [{ content: "Dosen PBO suka kuis dadakan", category: "kuliah", importance: 4, is_active: "true" }],
      },
      {
        name: "documents",
        x: 270,
        y: 230,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "name", type: "text" },
          { name: "category", type: "text", note: "jadwal_kuliah · jadwal_ujian · tugas" },
          { name: "status", type: "text", note: "uploaded → extracting → extracted" },
          { name: "storage_path", type: "text" },
        ],
        rows: [{ name: "KRS Genap 2026.pdf", category: "jadwal_kuliah", status: "extracted" }],
      },
      {
        name: "schedules",
        x: 520,
        y: 230,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "document_id", type: "uuid", fk: "documents.id" },
          { name: "type", type: "text", note: "kuliah · ujian" },
          { name: "title", type: "text" },
          { name: "day_of_week", type: "smallint" },
          { name: "start_time", type: "time" },
          { name: "room", type: "text" },
        ],
        rows: [
          { type: "kuliah", title: "Pemrograman Berorientasi Objek", day_of_week: 1, start_time: "07:30", room: "TILC 2.1" },
          { type: "kuliah", title: "Basis Data Lanjut", day_of_week: 1, start_time: "13:00", room: "Lab RPL 1" },
        ],
      },
      {
        name: "transactions",
        x: 520,
        y: 0,
        columns: [
          { name: "id", type: "uuid", pk: true },
          { name: "gmail_message_id", type: "text", note: "unique per user" },
          { name: "source", type: "text", note: "GoPay · BCA · QRIS" },
          { name: "merchant", type: "text" },
          { name: "amount", type: "numeric" },
          { name: "occurred_at", type: "timestamptz" },
        ],
        rows: [{ source: "QRIS", merchant: "Kantin SV", amount: 18000, occurred_at: "2026-12-11 12:14" }],
        query: {
          sql: "select sum(amount) from transactions\nwhere occurred_at >= date_trunc('month', now());",
          result: [{ sum: "Rp 1.284.500" }],
        },
      },
      {
        name: "integrations",
        x: 760,
        y: 0,
        columns: [
          { name: "user_id", type: "uuid", pk: true },
          { name: "provider", type: "text", note: "gmail" },
          { name: "refresh_token_enc", type: "text", note: "AES-256-GCM" },
          { name: "last_synced_at", type: "timestamptz" },
        ],
        rows: [{ provider: "gmail", refresh_token_enc: "…", last_synced_at: "2026-12-12 16:45" }],
      },
    ],
  },
  yayasan: {
    engine: "MySQL · Laravel migrations",
    tables: [
      {
        name: "sites",
        x: 270,
        y: 20,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "slug", type: "varchar", note: "yayasan · tk · sd · smp · sma" },
          { name: "theme", type: "varchar" },
        ],
        rows: [
          { id: 1, name: "Yayasan", slug: "yayasan" },
          { id: 2, name: "TK", slug: "tk" },
          { id: 3, name: "SD", slug: "sd" },
          { id: 4, name: "SMP", slug: "smp" },
          { id: 5, name: "SMA", slug: "sma" },
        ],
      },
      {
        name: "admins",
        x: 20,
        y: 20,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "email", type: "varchar" },
          { name: "password", type: "varchar", note: "bcrypt" },
        ],
        rows: [{ id: 1, name: "Admin SD", email: "admin.sd@…" }],
      },
      {
        name: "admin_sites",
        x: 20,
        y: 200,
        columns: [
          { name: "admin_id", type: "bigint", fk: "admins.id" },
          { name: "site_id", type: "bigint", fk: "sites.id" },
        ],
        rows: [{ admin_id: 1, site_id: 3 }],
      },
      {
        name: "contents",
        x: 520,
        y: 0,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "site_id", type: "bigint", fk: "sites.id" },
          { name: "title", type: "varchar" },
          { name: "body", type: "text" },
          { name: "image", type: "varchar" },
        ],
        rows: [{ site_id: 3, title: "Juara 1 lomba tahfidz tingkat kabupaten" }],
      },
      {
        name: "programs",
        x: 520,
        y: 170,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "site_id", type: "bigint", fk: "sites.id" },
          { name: "name", type: "varchar" },
          { name: "link", type: "varchar" },
        ],
        rows: [{ site_id: 4, name: "Kelas tahfidz" }],
      },
      {
        name: "staff",
        x: 270,
        y: 230,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "site_id", type: "bigint", fk: "sites.id" },
          { name: "name", type: "varchar" },
          { name: "nip", type: "varchar" },
          { name: "role", type: "varchar" },
          { name: "photo", type: "varchar" },
        ],
        rows: [{ site_id: 5, name: "Guru Matematika", role: "Guru" }],
      },
      {
        name: "galleries",
        x: 520,
        y: 320,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "site_id", type: "varchar" },
          { name: "title", type: "varchar" },
          { name: "image", type: "varchar" },
        ],
        rows: [{ site_id: "2", title: "Pentas seni TK" }],
      },
    ],
  },
  library: {
    engine: "MySQL 8.4",
    tables: [
      {
        name: "members",
        x: 20,
        y: 40,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "email", type: "varchar" },
          { name: "status", type: "enum" },
        ],
        rows: [
          { id: 88, name: "Dimas Ar", email: "dimas@mail.ugm.ac.id", status: "active" },
          { id: 91, name: "Salsa W", email: "salsa@mail.ugm.ac.id", status: "suspended" },
        ],
      },
      {
        name: "loans",
        x: 270,
        y: 110,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "member_id", type: "bigint", fk: "members.id" },
          { name: "copy_id", type: "bigint", fk: "copies.id" },
          { name: "due_at", type: "date" },
          { name: "returned_at", type: "datetime" },
        ],
        rows: [
          { id: 31, member_id: 88, copy_id: 1204, due_at: "2027-01-20", returned_at: null },
          { id: 30, member_id: 91, copy_id: 1188, due_at: "2026-12-01", returned_at: null },
        ],
        query: {
          sql: "select m.name, datediff(curdate(), l.due_at) as days_late\nfrom loans l join members m on m.id = l.member_id\nwhere l.returned_at is null and l.due_at < curdate();",
          result: [{ name: "Salsa W", days_late: 11 }],
        },
      },
      {
        name: "copies",
        x: 520,
        y: 40,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "book_id", type: "bigint", fk: "books.id" },
          { name: "barcode", type: "varchar" },
          { name: "shelf", type: "varchar" },
        ],
        rows: [{ id: 1204, book_id: 77, barcode: "LIB-0001204", shelf: "B3" }],
      },
      {
        name: "books",
        x: 520,
        y: 250,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "isbn", type: "varchar" },
          { name: "title", type: "varchar" },
          { name: "author", type: "varchar" },
          { name: "year", type: "year" },
        ],
        rows: [{ id: 77, isbn: "978-1-4842-0000-0", title: "Laravel Up & Running", author: "M. Stauffer", year: 2023 }],
      },
    ],
  },
  chiffon: {
    engine: "MySQL",
    tables: [
      {
        name: "branches",
        x: 20,
        y: 20,
        columns: [
          { name: "id", type: "int", pk: true },
          { name: "name", type: "varchar" },
          { name: "address", type: "varchar" },
        ],
        rows: [
          { id: 1, name: "Wonosari", address: "Jl. Baron" },
          { id: 2, name: "Krumpul", address: "Krumpul, Gunungkidul" },
          { id: 3, name: "Playen", address: "Jl. Playen" },
        ],
      },
      {
        name: "sales",
        x: 260,
        y: 0,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "branch_id", type: "int", fk: "branches.id" },
          { name: "cashier_id", type: "int", fk: "users.id" },
          { name: "total", type: "decimal" },
          { name: "sold_at", type: "datetime" },
        ],
        rows: [{ id: 5021, branch_id: 1, total: 85000, sold_at: "2026-12-11 09:14" }],
        query: {
          sql: "select b.name, sum(s.total) as revenue\nfrom sales s join branches b on b.id = s.branch_id\nwhere s.sold_at >= '2026-12-01'\ngroup by b.name order by revenue desc;",
          result: [
            { name: "Wonosari", revenue: "Rp 22.180.000" },
            { name: "Krumpul", revenue: "Rp 15.910.000" },
            { name: "Playen", revenue: "Rp 10.110.000" },
          ],
        },
      },
      {
        name: "sale_items",
        x: 500,
        y: 20,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "sale_id", type: "bigint", fk: "sales.id" },
          { name: "product_id", type: "int", fk: "products.id" },
          { name: "qty", type: "int" },
          { name: "price", type: "decimal" },
        ],
        rows: [{ id: 9930, sale_id: 5021, product_id: 2, qty: 1, price: 85000 }],
      },
      {
        name: "products",
        x: 500,
        y: 240,
        columns: [
          { name: "id", type: "int", pk: true },
          { name: "name", type: "varchar" },
          { name: "price", type: "decimal" },
        ],
        rows: [
          { id: 1, name: "Chiffon pandan", price: 75000 },
          { id: 2, name: "Chiffon keju", price: 85000 },
        ],
      },
      {
        name: "stock_movements",
        x: 240,
        y: 240,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "branch_id", type: "int", fk: "branches.id" },
          { name: "ingredient", type: "varchar" },
          { name: "delta", type: "decimal", note: "+ in, − out" },
          { name: "reason", type: "enum", note: "purchase · production · waste" },
        ],
        rows: [{ id: 3302, branch_id: 1, ingredient: "Tepung", delta: -2.5, reason: "production" }],
      },
      {
        name: "users",
        x: 20,
        y: 250,
        columns: [
          { name: "id", type: "int", pk: true },
          { name: "name", type: "varchar" },
          { name: "role", type: "enum", note: "owner · cashier" },
        ],
        rows: [{ id: 4, name: "Kasir Wonosari", role: "cashier" }],
      },
    ],
  },
  silaboe: {
    engine: "MySQL",
    tables: [
      {
        name: "users",
        x: 20,
        y: 30,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "nim_nip", type: "varchar" },
          { name: "role", type: "enum", note: "student · lecturer · admin" },
        ],
        rows: [{ id: 17, name: "Mahasiswa TRPL", nim_nip: "24/5xxxxx/SV", role: "student" }],
      },
      {
        name: "borrowings",
        x: 270,
        y: 110,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "user_id", type: "bigint", fk: "users.id" },
          { name: "room_id", type: "bigint", fk: "rooms.id" },
          { name: "starts_at", type: "datetime" },
          { name: "ends_at", type: "datetime" },
          { name: "status", type: "enum" },
          { name: "approved_by", type: "bigint", fk: "users.id" },
        ],
        rows: [{ id: 388, user_id: 17, room_id: 3, starts_at: "2027-01-18 10:00", ends_at: "2027-01-18 12:00", status: "pending" }],
        query: {
          sql: "select count(*) as clashes from borrowings\nwhere room_id = 3 and status in ('approved','in_use')\n  and starts_at < '2027-01-18 12:00'\n  and ends_at > '2027-01-18 10:00';",
          result: [{ clashes: 0 }],
        },
      },
      {
        name: "rooms",
        x: 520,
        y: 30,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "capacity", type: "int" },
        ],
        rows: [{ id: 3, name: "Ruang Sidang", capacity: 24 }],
      },
      {
        name: "assets",
        x: 520,
        y: 230,
        columns: [
          { name: "id", type: "bigint", pk: true },
          { name: "name", type: "varchar" },
          { name: "code", type: "varchar" },
          { name: "condition", type: "enum" },
        ],
        rows: [{ id: 41, name: "Proyektor Epson", code: "DTEDI-PRJ-04", condition: "good" }],
      },
      {
        name: "borrowing_assets",
        x: 270,
        y: 330,
        columns: [
          { name: "borrowing_id", type: "bigint", fk: "borrowings.id" },
          { name: "asset_id", type: "bigint", fk: "assets.id" },
        ],
        rows: [{ borrowing_id: 388, asset_id: 41 }],
      },
    ],
  },
};
