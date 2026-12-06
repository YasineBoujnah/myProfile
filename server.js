const http = require("http");
const fs = require("fs");
const path = require("path");

const ROOT_DIR = __dirname;
const TARGET_EMAIL = "yassineboujnah567@gmail.com";

loadEnvFile(path.join(ROOT_DIR, ".env"));

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || (process.env.PORT ? "0.0.0.0" : "127.0.0.1");
const GMAIL_USER = (process.env.GMAIL_USER || TARGET_EMAIL).trim();
const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");

let nodemailer = null;
try {
  nodemailer = require("nodemailer");
} catch {
  // Optional unless SMTP sending is enabled via npm install
}

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function handleContact(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: err.message });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !subject || !message) {
    return sendJson(res, 400, { ok: false, error: "All fields are required." });
  }
  if (!isEmailValid(email)) {
    return sendJson(res, 400, { ok: false, error: "Invalid email address." });
  }
  if (message.length > 5000 || subject.length > 200 || name.length > 120) {
    return sendJson(res, 400, { ok: false, error: "Input exceeds maximum allowed length." });
  }

  if (!nodemailer || !GMAIL_APP_PASSWORD) {
    return sendJson(res, 200, {
      ok: false,
      configured: false,
      error: "SMTP is not configured on this server."
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD
      }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: TARGET_EMAIL,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e2e8f0;border-radius:10px;">
          <h2 style="margin:0 0 12px;color:#0f172a;">New Portfolio Contact Message</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;" />
          <p style="white-space:pre-wrap;line-height:1.6;color:#1e293b;">${escapeHtml(message)}</p>
        </div>
      `
    });

    return sendJson(res, 200, { ok: true, message: "Email delivered via Gmail SMTP." });
  } catch (err) {
    console.error("SMTP send failed:", err.message);
    return sendJson(res, 500, { ok: false, error: "Failed to deliver email via SMTP." });
  }
}

function serveStatic(req, res, urlPath) {
  let reqPath = decodeURIComponent(urlPath.split("?")[0]);
  if (reqPath === "/") reqPath = "/index.html";

  const resolved = path.resolve(ROOT_DIR, "." + reqPath);
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== ROOT_DIR) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.writeHead(404);
    return res.end("Not found");
  }

  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream"
  });
  fs.createReadStream(resolved).pipe(res);
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (req.method === "GET" && urlPath === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      smtpConfigured: Boolean(nodemailer && GMAIL_APP_PASSWORD)
    });
  }

  if (req.method === "POST" && urlPath === "/api/contact") {
    return handleContact(req, res);
  }

  if (req.method === "GET" || req.method === "HEAD") {
    return serveStatic(req, res, req.url || "/");
  }

  res.writeHead(405);
  res.end("Method Not Allowed");
});

server.listen(PORT, HOST, () => {
  const smtpReady = Boolean(nodemailer && GMAIL_APP_PASSWORD);
  console.log(`Portfolio server running at http://${HOST}:${PORT}`);
  console.log(`Gmail SMTP status: ${smtpReady ? "ENABLED" : "NOT CONFIGURED (set GMAIL_APP_PASSWORD in .env)"}`);
});
