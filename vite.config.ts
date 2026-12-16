import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const API_ROUTES = ['/api/consultation', '/api/trial', '/api/support-doc'] as const;
const THANK_YOU_PATHS = new Set([
  '/cam-on',
  '/cam-on/',
  '/cam-on/dung-thu',
  '/cam-on/dung-thu/',
  '/cam-on/tu-van',
  '/cam-on/tu-van/',
  '/cam-on/tai-lieu',
  '/cam-on/tai-lieu/',
]);

function readJsonBody(req: any): Promise<Record<string, unknown> | null> {
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size <= 65536) chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? (JSON.parse(text) as Record<string, unknown>) : {});
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

const enjibimDevPlugin = (): Plugin => {
  const attach = (server: {
    middlewares: {
      use: (
        fnOrPath: string | ((req: any, res: any, next: () => void) => void),
        fn?: (req: any, res: any, next: () => void) => void,
      ) => void;
    };
  }) => {
    server.middlewares.use((req, _res, next) => {
      const urlPath = (req.url || '/').split('?')[0];
      if (THANK_YOU_PATHS.has(urlPath)) {
        const query = req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        req.url = `/thank-you.html${query}`;
      }
      next();
    });

    for (const route of API_ROUTES) {
      const modulePath = path.join(rootDir, 'api', `${route.replace('/api/', '')}.js`);
      server.middlewares.use(route, async (req, res) => {
        if (!fs.existsSync(modulePath)) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
            return;
          }
          const body = await readJsonBody(req);
          if (!body) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, message: 'Dữ liệu JSON không hợp lệ.' }));
            return;
          }
          if (String(body.website || body.honeypot || '').trim()) {
            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true, submissionId: 'TEST-HONEYPOT' }));
            return;
          }
          const fullName = String(body.fullName || '').trim();
          const phone = String(body.phone || '').trim();
          const email = String(body.email || '').trim();
          if (!fullName || !phone || !email || body.consent !== true) {
            res.statusCode = 400;
            res.end(JSON.stringify({ ok: false, message: 'Vui lòng điền đầy đủ các trường bắt buộc.' }));
            return;
          }
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              ok: true,
              submissionId: `TEST-${randomUUID().slice(0, 8).toUpperCase()}`,
              localTest: true,
            }),
          );
          return;
        }
        const { default: handler } = await import(/* @vite-ignore */ modulePath);
        return handler(req, res);
      });
    }
  };

  return {
    name: 'enjibim-dev-mpa-and-api',
    configureServer: attach,
    configurePreviewServer: attach,
  };
};

export default defineConfig(({ mode }) => {
  const env = {
    ...loadEnv(mode, process.cwd(), 'ERP_'),
    ...loadEnv(mode, process.cwd(), 'LEAD_'),
    ...loadEnv(mode, process.cwd(), 'ENJIBIM_'),
  };
  for (const [k, v] of Object.entries(env)) {
    if (!process.env[k]) process.env[k] = v;
  }

  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [react(), enjibimDevPlugin()],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(rootDir, 'index.html'),
          reader: path.resolve(rootDir, 'reader.html'),
          thankYou: path.resolve(rootDir, 'thank-you.html'),
        },
      },
    },
    server: {
      ...(process.env.CMS_LOCAL_PREVIEW === '1'
        ? { cors: { origin: ['null', /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/] } }
        : {}),
      port: 5175,
    },
  };
});
