import { db } from "@/lib/editorial/store";
import { editorialMode } from "@/lib/editorial/config";
import { currentUser } from "@/lib/editorial/auth";
import { findRole } from "./roles";

export async function networkUser() {
  const user = await currentUser();
  const recruiters = process.env.NETWORK_RECRUITERS?.toLowerCase().split(",").map(s => s.trim());
  return user && (user.role === "owner" || recruiters?.includes(user.username.toLowerCase())) ? user : null;
}

export function networkDb() {
  const connection = db();
  connection.exec(`
    CREATE TABLE IF NOT EXISTS network_profiles (
      id TEXT PRIMARY KEY, zoho TEXT UNIQUE, name TEXT NOT NULL, role TEXT NOT NULL,
      years REAL NOT NULL, city TEXT NOT NULL, availability TEXT NOT NULL,
      skills TEXT NOT NULL, project TEXT NOT NULL, photo BLOB,
      consent TEXT NOT NULL, expires TEXT NOT NULL, editor TEXT NOT NULL,
      live INTEGER NOT NULL, featured INTEGER NOT NULL, version INTEGER NOT NULL,
      updated TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS network_codes (
      email TEXT PRIMARY KEY, digest TEXT NOT NULL, sent INTEGER NOT NULL, attempts INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS network_requests (
      id TEXT PRIMARY KEY, email TEXT NOT NULL, shortlist TEXT NOT NULL,
      brief TEXT NOT NULL, created TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS network_live ON network_profiles(live, updated DESC);
  `);
  return connection;
}

export type Profile = {
  id: string; name: string; role: string; years: number; city: string;
  availability: string; skills: string; project: string; hasPhoto: number;
};
export type RecordDetails = Profile & {
  zoho: string | null; consent: string; expires: string; live: number; featured: number; version: number; editor: string;
};
const fields = "id,name,role,years,city,availability,skills,project,photo IS NOT NULL AS hasPhoto";
const visible = "live=1 AND length(consent)>0 AND expires>=date('now')";
export type Filters = Record<string, string | undefined>;

export function directory(filters: Filters = {}, featured = false, size = 12) {
  if (!editorialMode()) return { profiles: [], total: 0, page: 1 };
  const where = [visible];
  const values: (string | number)[] = [];
  if (featured) where.push("featured=1");
  for (const field of ["role", "availability"]) {
    if (filters[field]) {
      where.push(field + "=?");
      values.push(filters[field]);
    }
  }
  if (Number(filters.years) > 0) {
    where.push("years>=?");
    values.push(Number(filters.years));
  }
  if (filters.city) {
    where.push("instr(lower(city),lower(?))>0");
    values.push(filters.city.trim());
  }
  for (const term of filters.q?.trim().split(/[,\s]+/).slice(0, 12) ?? []) {
    where.push("instr(lower(replace(role,'-',' ')||' '||skills||' '||project),lower(?))>0");
    values.push(term);
  }
  const sql = " FROM network_profiles WHERE " + where.join(" AND ");
  const conn = networkDb();
  const total = Number(conn.prepare("SELECT count(*) AS n" + sql).get(...values)?.n);
  const page = Math.max(1, Math.min(Math.ceil(total / size), Math.floor(Number(filters.page)) || 1));
  const profiles = conn.prepare("SELECT " + fields + sql + " ORDER BY updated DESC,id LIMIT ? OFFSET ?")
    .all(...values, size, (page - 1) * size) as Profile[];
  return { profiles, total, page };
}

export function profilePhoto(id: string, staff: boolean) {
  if (!editorialMode()) return;
  return networkDb().prepare("SELECT photo FROM network_profiles WHERE id=?" + (staff ? "" : " AND " + visible))
    .get(id)?.photo as Uint8Array | undefined;
}

export function profileRecord(id: string) {
  return networkDb().prepare("SELECT " + fields + ", zoho,consent,expires,live,featured,version,editor FROM network_profiles WHERE id=?")
    .get(id) as RecordDetails | undefined;
}

export function staffList() {
  return networkDb().prepare("SELECT id,name,role,live,expires FROM network_profiles ORDER BY updated DESC")
    .all() as Pick<RecordDetails,"id"|"name"|"role"|"live"|"expires">[];
}

export function profileLabel(profile: Profile) {
  return findRole(profile.role)?.title.replace(/s$/, "").replace(/^./, c => c.toUpperCase());
}