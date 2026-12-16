# enjibim-cic

Landing page chính thức, trình đọc tài liệu PDF trực tuyến (`/reader.html`) và hệ thống trang cảm ơn sau đăng ký (`/cam-on/**`) cho sản phẩm **enjiBIM** (`https://enjibim.vn`) — phát triển bởi **CIC**.

## Ngăn xếp công nghệ

- **Frontend:** Vite 6 MPA (`index.html`, `reader.html`, `thank-you.html`), React 19, TypeScript, Tailwind CSS 3, `pdfjs-dist` (self-host 100%).
- **CMS & Prerender:** Hợp đồng nội dung `shared/content-contract.js` (`enjibim-v1`), `esbuild` + `renderToString` (`scripts/prerender.mjs`), schema JSON-LD (`SoftwareApplication`, `Organization`, `FAQPage`), `robots.txt`, `sitemap.xml`, SHA-256 `release.json`.
- **Kiểm soát chất lượng:** `secret-scan.mjs`, `verify-cms-build.mjs`, `tests/governance.test.mjs`, `preflight-release.mjs` (`npm run ci:gate`).

## Lệnh thường dùng

```bash
npm install
npm run dev        # Chạy dev server Vite
npm run build      # Copy pdfjs local, chuẩn hóa CMS, typecheck, build Vite & prerender SEO
npm run preview    # Chạy bản build qua vite preview
npm run ci:gate    # Chạy đầy đủ Secret Scan + TSC + CMS Build Test + Governance Tests + Preflight
```

## Đường dẫn kiểm thử cục bộ

- Trang chủ: `/`
- Trang cảm ơn Tư vấn / Dùng thử / Tài liệu: `/cam-on/tu-van/`, `/cam-on/dung-thu/` (hoặc `/cam-on/`), `/cam-on/tai-lieu/` (hoặc gắn `?cms-preview=1` để xem trực tiếp không qua submit form).
- Trình đọc PDF online: `/reader.html`

> **Lưu ý triển khai Production (Phase 5 & 6):** Hiện tại `vite.config.ts` mở sẵn fallback test submit form cục bộ và `src/App.tsx` giữ nút đọc tài liệu luôn mở modal `#docdialog` để phục vụ kiểm thử. Trước khi Go-Live cần hoàn thiện `api/_proxy.js`, `api/*.js`, SQL ERP (`docs/erp/`), và cập nhật `deploy/viettel/server.mjs` theo lộ trình trong [docs/04-TASK-BOARD.md](./docs/04-TASK-BOARD.md).

## Tài liệu dự án

Xem bộ tài liệu kiến trúc và quy chuẩn đầy đủ tại [AGENTS.md](./AGENTS.md) và [docs/README.md](./docs/README.md).
