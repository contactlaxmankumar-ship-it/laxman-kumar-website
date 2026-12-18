const required = ["CRON_SUPABASE_URL", "CRON_SUPABASE_SERVICE_ROLE_KEY", "CRON_RESEND_API_KEY", "CRON_EMAIL_FROM", "CRON_ADMIN_EMAIL"];
const missing = required.filter((key) => !process.env[key]);
if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(", ")}`);

const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
const base = process.env.CRON_SUPABASE_URL.replace(/\/$/, "");
const headers = {
  apikey: process.env.CRON_SUPABASE_SERVICE_ROLE_KEY,
  Authorization: `Bearer ${process.env.CRON_SUPABASE_SERVICE_ROLE_KEY}`,
};

async function fetchRows(table, select) {
  const url = new URL(`${base}/rest/v1/${table}`);
  url.searchParams.set("select", select);
  url.searchParams.set("created_at", `gte.${since}`);
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`Supabase ${table} query failed: ${response.status} ${await response.text()}`);
  return response.json();
}

const [members, enquiries, subscribers] = await Promise.all([
  fetchRows("community_members", "id,full_name,email,city,created_at"),
  fetchRows("enquiries", "id,name,email,purpose,created_at"),
  fetchRows("newsletter_subscribers", "id,email,created_at"),
]);

const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#080808;color:#f8f5ee;padding:24px"><main style="max-width:640px;margin:auto;border:1px solid #806532;padding:28px;background:#111"><p style="color:#c6a15b;letter-spacing:3px">THE INSIGHT ROOM WRITES</p><h1>Daily website summary</h1><p>Last 24 hours</p><h2>Community registrations: ${members.length}</h2><ul>${members.map((m) => `<li>${escapeHtml(m.full_name)} — ${escapeHtml(m.city)} (${escapeHtml(m.email)})</li>`).join("") || "<li>No new registrations</li>"}</ul><h2>New enquiries: ${enquiries.length}</h2><ul>${enquiries.map((e) => `<li>${escapeHtml(e.name)} — ${escapeHtml(e.purpose)} (${escapeHtml(e.email)})</li>`).join("") || "<li>No new enquiries</li>"}</ul><h2>New newsletter subscribers: ${subscribers.length}</h2><p>${subscribers.map((s) => escapeHtml(s.email)).join(", ") || "No new subscribers"}</p></main></body></html>`;
const text = `Daily website summary (last 24 hours)\nCommunity registrations: ${members.length}\nNew enquiries: ${enquiries.length}\nNew newsletter subscribers: ${subscribers.length}`;
const response = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.CRON_RESEND_API_KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({ from: process.env.CRON_EMAIL_FROM, to: process.env.CRON_ADMIN_EMAIL, subject: "LaxmanKumar.in — Daily website summary", html, text }),
});
if (!response.ok) throw new Error(`Resend failed: ${response.status} ${await response.text()}`);
console.log("Daily summary email sent.");

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
