import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const FORBIDDEN_FILES = [
  /^\.env$/i,
  /^\.env\.(?!example$)/i,
  /\.pem$/i,
  /\.key$/i,
  /id_rsa$/i,
];

const SECRET_PATTERNS = [
  {
    id: 'PRIVATE_KEY_BLOCK',
    description: 'RSA / EC / OpenSSH Private Key',
    regex: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/,
  },
  {
    id: 'GOOGLE_GEMINI_API_KEY',
    description: 'Google / Gemini API Key',
    regex: /\bAIzaSy[0-9A-Za-z_-]{33}\b/,
  },
  {
    id: 'SUPABASE_SECRET_KEY',
    description: 'Supabase Secret Key',
    regex: /\b(?:sb_secret_[0-9A-Za-z_-]{20,}|sbp_[0-9a-f]{32,})\b/,
  },
  {
    id: 'POSTGRES_CONNECTION_URI',
    description: 'Hardcoded PostgreSQL URI with password',
    regex: /postgres(?:ql)?:\/\/[^/\s:@]+:[^@\s"'`]+@[^/\s"'`]+\.[a-z]{2,}/i,
  },
  {
    id: 'AWS_ACCESS_KEY_ID',
    description: 'AWS Access Key ID',
    regex: /\bAKIA[0-9A-Z]{16}\b/,
  },
  {
    id: 'GITHUB_PAT_TOKEN',
    description: 'GitHub Personal Access Token',
    regex: /\b(?:ghp_[0-9A-Za-z]{36}|github_pat_[0-9A-Za-z_]{50,})\b/,
  },
  {
    id: 'HARDCODED_PROJECT_SECRET',
    description: 'Hardcoded ENJIBIM_LEAD_SECRET / ERP_WORKER_KEY / RESEND_API_KEY',
    regex: /\b(?:ENJIBIM_LEAD_SECRET|ERP_WORKER_KEY|RESEND_API_KEY)\s*[:=]\s*["']?(?!__[A-Z0-9_]+__)[A-Za-z0-9+/_=-]{20,}/,
  },
];

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'public', '.tmp-cms-test']);
const SKIP_REL_PREFIXES = ['docs/prototype/'];
const BINARY_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.svg',
  '.pdf', '.mp4', '.webm', '.woff', '.woff2', '.ttf', '.eot', '.lock',
]);

function walkWorkspace(dir, base = rootDir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(base, full).replace(/\\/g, '/');
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      if (SKIP_REL_PREFIXES.some((p) => `${rel}/`.startsWith(p))) continue;
      out.push(...walkWorkspace(full, base));
    } else if (entry.isFile()) {
      out.push(rel);
    }
  }
  return out;
}

function collectCandidateFiles(root = rootDir) {
  try {
    const raw = execSync('git ls-files', {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const tracked = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (tracked.length) return tracked;
  } catch {
    // Fallback when workspace is not initialized as a git repo yet
  }
  return walkWorkspace(root);
}

export function runSecretScan(root = rootDir) {
  const findings = [];
  const files = collectCandidateFiles(root);

  for (const relPath of files) {
    const normalized = relPath.replace(/\\/g, '/');
    if (SKIP_REL_PREFIXES.some((p) => normalized.startsWith(p))) continue;

    for (const rule of FORBIDDEN_FILES) {
      if (rule.test(path.basename(normalized))) {
        findings.push({ file: normalized, rule: 'FORBIDDEN_ENV_OR_KEY_FILE', detail: 'Sensitive file found' });
      }
    }

    const ext = path.extname(normalized).toLowerCase();
    if (BINARY_EXTENSIONS.has(ext) || normalized === 'package-lock.json') continue;

    const abs = path.join(root, normalized);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');

    for (const pattern of SECRET_PATTERNS) {
      if (pattern.regex.test(text)) {
        findings.push({ file: normalized, rule: pattern.id, detail: pattern.description });
      }
    }
  }

  return findings;
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const findings = runSecretScan();
  if (findings.length) {
    console.error(`Secret scan failed (${findings.length} finding(s)):`);
    for (const item of findings) console.error(`  - [${item.rule}] ${item.file}: ${item.detail}`);
    process.exit(1);
  }
  console.log('Secret scan passed: 0 secrets or forbidden files detected.');
}
