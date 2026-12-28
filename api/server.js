/* Progress API for the study site: accounts, sessions and one row per finished page.
   Settings (environment variables):
     DATABASE_URL     Postgres connection string
     SIGNUP_CODE      code a classmate needs to create an account
     ALLOWED_ORIGINS  comma-separated site origins, e.g. https://ravindu928.github.io
     DB_CA            optional: database CA certificate (PEM), turns on certificate checking
     PORT             set by the host */
import http from "node:http";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import pg from "pg";

const { DATABASE_URL, SIGNUP_CODE, DB_CA, PORT = "3000" } = process.env;
const ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
for (const [name, ok] of [["DATABASE_URL", DATABASE_URL], ["SIGNUP_CODE", SIGNUP_CODE], ["ALLOWED_ORIGINS", ORIGINS.length]]) {
  if (!ok) { console.error(`Missing setting: ${name}`); process.exit(1); }
}

const MAX_BODY = 256 * 1024, MAX_PAGES = 2000, WINDOW = 15 * 60 * 1000;
const PAGE = /^[a-z0-9-]{1,80}\/[a-z0-9-]{1,80}\/[a-z0-9-]{1,120}$/;

/* pg lets sslmode in the URL override the ssl option, so take it out and set ssl here */
const url = new URL(DATABASE_URL);
const noTls = url.searchParams.get("sslmode") === "disable"; /* local testing only */
url.searchParams.delete("sslmode");
const db = new pg.Pool({
  connectionString: url.toString(), max: 5, connectionTimeoutMillis: 10000,
  ssl: noTls ? false : DB_CA ? { ca: DB_CA, rejectUnauthorized: true } : { rejectUnauthorized: false }
});
db.on("error", (e) => console.error("database connection lost:", e.message));

const SCHEMA = `
  CREATE SCHEMA IF NOT EXISTS study;
  CREATE TABLE IF NOT EXISTS study.users (
    id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username      text NOT NULL UNIQUE,
    password_hash text NOT NULL,
    created_at    timestamptz NOT NULL DEFAULT now()
  );
  CREATE TABLE IF NOT EXISTS study.sessions (
    token_hash text PRIMARY KEY,
    user_id    bigint NOT NULL REFERENCES study.users(id) ON DELETE CASCADE,
    expires_at timestamptz NOT NULL
  );
  CREATE TABLE IF NOT EXISTS study.progress (
    user_id bigint NOT NULL REFERENCES study.users(id) ON DELETE CASCADE,
    page    text NOT NULL,
    correct smallint,
    total   smallint,
    done_at timestamptz NOT NULL DEFAULT now(),
    seq     bigint GENERATED ALWAYS AS IDENTITY, /* order pages were finished in */
    PRIMARY KEY (user_id, page)
  );`;

class Fail extends Error { constructor(status, message) { super(message); this.status = status; } }
const sha = (s) => createHash("sha256").update(s).digest();
const kdf = promisify(scrypt);
async function hashPassword(pw) {
  const salt = randomBytes(16);
  return salt.toString("hex") + ":" + (await kdf(pw, salt, 64)).toString("hex");
}
async function checkPassword(pw, stored) {
  const [salt, hash] = stored.split(":").map((x) => Buffer.from(x, "hex"));
  return timingSafeEqual(await kdf(pw, salt, 64), hash);
}
const DUMMY = await hashPassword(randomBytes(16).toString("hex")); /* unknown users take as long as wrong passwords */

/* attempts per key in a 15 minute window, kept in memory */
const tries = new Map();
setInterval(() => { const now = Date.now(); for (const [key, t] of tries) if (t.until < now) tries.delete(key); }, WINDOW).unref();
function limit(key, max) {
  const now = Date.now();
  let t = tries.get(key);
  if (!t || t.until < now) tries.set(key, t = { n: 0, until: now + WINDOW });
  if (++t.n > max) throw new Fail(429, "Too many attempts. Try again in 15 minutes.");
}

const text = (v) => typeof v === "string" ? v : ""; /* other JSON types count as empty */
function credentials(body) {
  const username = text(body.username).trim().toLowerCase(), password = text(body.password);
  if (!/^[a-z0-9_.-]{3,30}$/.test(username)) throw new Fail(400, "Username: 3 to 30 letters, numbers, dots, dashes or underscores.");
  if (password.length < 8 || password.length > 200) throw new Fail(400, "Password: at least 8 characters.");
  return { username, password };
}
async function startSession(userId, username) {
  const token = randomBytes(32).toString("base64url");
  await db.query("DELETE FROM study.sessions WHERE expires_at < now()");
  await db.query("INSERT INTO study.sessions VALUES ($1, $2, now() + interval '180 days')", [sha(token).toString("hex"), userId]);
  return { token, username };
}
function tokenHash(req) {
  const m = /^Bearer ([\w-]{43})$/.exec(req.headers.authorization || "");
  if (!m) throw new Fail(401, "Please sign in.");
  return sha(m[1]).toString("hex");
}

const routes = {
  async "GET /health"() { await db.query("SELECT 1"); return { ok: true }; },

  async "POST /signup"(req, body) {
    limit("signup", 60);
    if (!timingSafeEqual(sha(text(body.code)), sha(SIGNUP_CODE))) throw new Fail(403, "That invite code isn't right.");
    const { username, password } = credentials(body);
    const r = await db.query("INSERT INTO study.users (username, password_hash) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING id", [username, await hashPassword(password)]);
    if (!r.rowCount) throw new Fail(409, "That username is taken.");
    return startSession(r.rows[0].id, username);
  },

  async "POST /login"(req, body) {
    const { username, password } = credentials(body);
    limit("login:" + username, 10);
    const u = (await db.query("SELECT id, password_hash FROM study.users WHERE username = $1", [username])).rows[0];
    if (!(await checkPassword(password, u ? u.password_hash : DUMMY)) || !u) throw new Fail(401, "Wrong username or password.");
    tries.delete("login:" + username);
    return startSession(u.id, username);
  },

  async "POST /logout"(req) {
    await db.query("DELETE FROM study.sessions WHERE token_hash = $1", [tokenHash(req)]);
    return { ok: true };
  },

  /* saves the pages sent (may be none) and returns everything this user has finished, oldest first */
  async "POST /progress"(req, body) {
    const s = (await db.query("SELECT user_id FROM study.sessions WHERE token_hash = $1 AND expires_at > now()", [tokenHash(req)])).rows[0];
    if (!s) throw new Fail(401, "Please sign in again.");
    const items = body.items ?? [];
    if (!Array.isArray(items) || items.length > MAX_PAGES) throw new Fail(400, "Bad progress data.");
    const byPage = new Map(); /* one entry per page: an upsert can't touch the same row twice */
    for (const it of items) {
      const scored = it?.total != null;
      if (typeof it?.page !== "string" || !PAGE.test(it.page) ||
        (scored && !(Number.isInteger(it.total) && Number.isInteger(it.correct) && it.correct >= 0 && it.correct <= it.total && it.total <= 1000))) throw new Fail(400, "Bad progress data.");
      byPage.set(it.page, [scored ? it.correct : null, scored ? it.total : null]);
    }
    if (byPage.size) {
      const have = (await db.query("SELECT count(*)::int AS n FROM study.progress WHERE user_id = $1 AND page <> ALL($2::text[])", [s.user_id, [...byPage.keys()]])).rows[0].n;
      if (have + byPage.size > MAX_PAGES) throw new Fail(400, "Too many pages.");
      const v = [...byPage.values()];
      await db.query(
        `INSERT INTO study.progress (user_id, page, correct, total)
         SELECT $1, t.page, t.correct, t.total FROM unnest($2::text[], $3::smallint[], $4::smallint[]) WITH ORDINALITY AS t(page, correct, total, n) ORDER BY t.n
         ON CONFLICT (user_id, page) DO UPDATE SET
           correct = CASE WHEN excluded.total IS NULL THEN progress.correct ELSE excluded.correct END,
           total   = coalesce(excluded.total, progress.total)`,
        [s.user_id, [...byPage.keys()], v.map((x) => x[0]), v.map((x) => x[1])]);
    }
    return { items: (await db.query("SELECT page, correct, total FROM study.progress WHERE user_id = $1 ORDER BY seq", [s.user_id])).rows };
  }
};

async function readBody(req) {
  const parts = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Fail(413, "Too much data."); parts.push(c); }
  if (!size) return {};
  let body; try { body = JSON.parse(Buffer.concat(parts).toString("utf8")); } catch { throw new Fail(400, "Bad JSON."); }
  if (!body || typeof body !== "object") throw new Fail(400, "Bad JSON.");
  return body;
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;
  res.setHeader("Vary", "Origin");
  res.setHeader("Cache-Control", "no-store");
  if (origin && ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST");
    res.setHeader("Access-Control-Max-Age", "86400");
  }
  if (req.method === "OPTIONS") { res.writeHead(204).end(); return; }
  let status = 200, out;
  try {
    const path = req.url.split("?")[0], route = Object.hasOwn(routes, `${req.method} ${path}`) && routes[`${req.method} ${path}`];
    if (!route) throw new Fail(404, "Not found.");
    out = await route(req, req.method === "POST" ? await readBody(req) : {});
  } catch (e) {
    status = e instanceof Fail ? e.status : 500;
    if (status === 500) console.error(req.method, req.url, e);
    if (status === 413) res.setHeader("Connection", "close");
    out = { error: status === 500 ? "Something went wrong on the server." : e.message };
  }
  res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(out));
});

await db.query(SCHEMA);
server.listen(Number(PORT), "0.0.0.0", () => console.log(`Progress API listening on ${PORT}`));
process.on("SIGTERM", () => server.close(() => db.end().then(() => process.exit(0))));
