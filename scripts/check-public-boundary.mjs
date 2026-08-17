import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".next", ".vercel", "coverage"]);
const ignoredFiles = new Set(["tsconfig.tsbuildinfo"]);
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    if (!entry.isDirectory() && ignoredFiles.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(path.relative(root, full).replaceAll("\\", "/"));
  }
}
walk(root);

const manifest = JSON.parse(fs.readFileSync(path.join(root, "PUBLIC-MANIFEST.json"), "utf8"));
const allowed = new Set(manifest.files);
const unclassified = files.filter((f) => !allowed.has(f) && f !== "PUBLIC-MANIFEST.json");
const missing = [...allowed].filter((f) => !files.includes(f));

const blockedPath = /(\.env($|\.)|\.pem$|\.key$|\.p12$|\.pfx$|\.sqlite|\.db$|\.dump$|\.zip$|private|customer|production-trace|secrets?)/i;
const blockedFiles = files.filter((f) => blockedPath.test(f) && f !== ".env.example" && !f.includes("PUBLIC_PRIVATE_BOUNDARY"));

const secretPatterns = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /(?:api[_-]?key|secret|token|password)\s*[:=]\s*["']?[A-Za-z0-9_\-]{20,}/i,
  /gh[pousr]_[A-Za-z0-9_]{20,}/,
];
const secretHits = [];
for (const file of files) {
  const full = path.join(root, file);
  const stat = fs.statSync(full);
  if (stat.size > 1_500_000) continue;
  let content = "";
  try { content = fs.readFileSync(full, "utf8"); } catch { continue; }
  if (secretPatterns.some((pattern) => pattern.test(content))) secretHits.push(file);
}

for (const file of files.filter((f) => f.startsWith("data/") && f.endsWith(".json"))) {
  const data = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
  if (data.synthetic !== true) secretHits.push(`${file} (missing synthetic=true)`);
}

if (unclassified.length || missing.length || blockedFiles.length || secretHits.length) {
  console.error("Public boundary check failed.");
  if (unclassified.length) console.error("Unclassified:", unclassified);
  if (missing.length) console.error("Manifest entries missing:", missing);
  if (blockedFiles.length) console.error("Blocked path shapes:", blockedFiles);
  if (secretHits.length) console.error("Potential secret/data violations:", secretHits);
  process.exit(1);
}
console.log(`Public boundary PASS (${files.length} classified files).`);
