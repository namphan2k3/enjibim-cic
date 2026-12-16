# AGENTS.md – Hiến Pháp & Quy Chuẩn Bắt Buộc Cho AI (enjiBIM)

Tài liệu này quy định kỷ luật kỹ thuật, kiến trúc và kiểm soát chất lượng bắt buộc cho **mọi phiên làm việc của AI hoặc Developer** trên dự án `cic-ldp-enjibim` (`https://enjibim.vn`). Đọc kỹ trước khi viết code, tạo commit hoặc báo hoàn thành.

---

## 0. Kỷ Luật Kế Hoạch & Ghi Log 2 Tầng Bắt Buộc

1. **Đọc ngữ cảnh trước khi chạm code:** Trước mỗi task, bắt buộc đọc [`docs/04-TASK-BOARD.md`](./docs/04-TASK-BOARD.md), [`docs/05-ADRS.md`](./docs/05-ADRS.md) và mục mới nhất trong [`docs/07-WORKLOG.md`](./docs/07-WORKLOG.md).
2. **Không code khi chưa đối chiếu thiết kế & hợp đồng dữ liệu:** Mọi thay đổi UI phải đối chiếu [`docs/06-SITEMAP-AND-UI-MATRIX.md`](./docs/06-SITEMAP-AND-UI-MATRIX.md) và [`docs/02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md`](./docs/02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md).
3. **BẮT BUỘC ghi Nhật ký Phiên Làm Việc (`docs/07-WORKLOG.md`) ở MỌI lượt hoàn thành task** (kể cả giai đoạn docs hay UI):
   - Chèn 1 mục mới lên đầu Phần 2 theo định dạng `## [YYYY-MM-DD HH:mm] – <Phase / Task>` gồm: mục tiêu phiên, danh sách tệp tạo/sửa, kết quả chạy `npm run ci:gate` + Visual Audit, và việc tiếp theo.
4. **BẮT BUỘC ghi Nhật ký Update Production (`docs/09-PRODUCTION-UPDATE-LOG.md`)** bất cứ khi nào có thay đổi chạm tới:
   - SQL Migration cho CIC ERP (`docs/erp/**`), tầng API Proxy (`api/**`, `shared/server-request.js`), biến môi trường (`.env*`), script build/verify (`scripts/**`), hoặc cấu hình triển khai Viettel (`deploy/viettel/**`).
   - Toàn bộ thay đổi phía ERP phải sao lưu phạm vi `mkt_*` trước khi chạy và tuân thủ quy trình duyệt CMS (không `UPDATE` tay vượt guard).

---

## 1. Kiến Trúc & Biên Giới Dữ Liệu Bất Biến

1. **Stack chuẩn kế thừa từ `cic-ldp-enjicad`:**
   - Frontend: Vite 6 MPA (`index.html`, `reader.html`, `thank-you.html`) + React 19 + TypeScript + Tailwind CSS 3 + `pdfjs-dist` (self-host local).
   - Prerender & Server: `esbuild` + `react-dom/server` (`renderToString`) + Node.js ESM (`deploy/viettel/server.mjs`, `release-worker.mjs`) sau Apache SSL reverse proxy.
2. **Biên giới dữ liệu CMS (`cms-runtime.ts`):**
   - Mọi văn bản, link, danh sách, cấu hình nút và đường dẫn ảnh trong `src/components/**`, `src/reader/**`, `src/thank-you/**` chỉ đọc qua `src/content/cms-runtime.ts` (`getLocaleContent`) và `src/content/uiCopy.ts`.
   - **CẤM** import trực tiếp `defaults.*.json` hay `published.json` trong các file UI component; **CẤM** hardcode chuỗi hiển thị tiếng Việt, URL mạng xã hội hay link tải bộ cài trực tiếp trong `.tsx` (để bảo đảm CMS kiểm duyệt và khả năng mở rộng đa ngôn ngữ `en`/`cn`).
3. **Biên giới API & Bảo mật ERP:**
   - Trình duyệt **KHÔNG BAO GIỜ** gọi thẳng sang domain CIC ERP hay giữ secret. Mọi biểu mẫu gửi qua endpoint cùng origin (`/api/consultation`, `/api/trial`, `/api/support-doc`) do `api/_proxy.js` ký HMAC-SHA256 (`ENJIBIM_LEAD_SECRET`) và băm IP (`ipHash`).
4. **Bảo toàn bản thiết kế thuần gốc:**
   - Hai file gốc `index.html` (151.464 B) và `reader.html` (21.752 B) là chuẩn đối chiếu 1:1. Khi chuyển sang Phase 1 dựng dự án Vite, bắt buộc sao lưu nguyên trạng vào `docs/prototype/index.raw.html` và `docs/prototype/reader.raw.html` trước khi thay thế file entry tại root.

---

## 2. Giới Hạn Kích Thước File Cứng & Anti-Cramming

1. **Giới hạn cứng `<= 450 dòng` cho mọi file `.ts` và `.tsx` trong `src/**`** (mục tiêu chuẩn `< 300 dòng`, tự động chặn bởi `tests/governance.test.mjs`).
   - Khi một component hoặc module vượt ngưỡng, bắt buộc tách theo trách nhiệm (ví dụ: `DataFlowDiagram.tsx`, `GalleryCard.tsx`, `ReaderSidebar.tsx`, `ReaderStage.tsx`, `TocHotspots.tsx`).
   - Quy tắc này áp dụng cho mã nguồn `.ts`/`.tsx` trong `src/**`, **không áp dụng** cho tệp dữ liệu JSON (`src/content/defaults.*.json`, `published.json`).
2. **CẤM Single-line Cramming:** Không gộp nhiều câu lệnh trên 1 dòng bằng dấu `;` hoặc ép nhiều thẻ JSX dài lên cùng một dòng để né luật đếm dòng.
3. **Các mẫu mã bị cấm tuyệt đối trong `src/**` (kiểm tra tự động bởi `governance.test.mjs` & `preflight-release.mjs`):**
   - Cấm `window.alert()`, `window.confirm()`, `window.prompt()` — dùng `<dialog>` hoặc trạng thái inline UI.
   - Cấm link/CDN ngoài không kiểm soát: `ladipage.net`, `forms.gle`, `docs.google.com/forms`, `cdn.jsdelivr.net`, hotlink `images.pexels.com`.
   - Cấm nhúng chuỗi `data:image/` base64 dài `> 500` ký tự trong `src/**` (dùng tệp tĩnh trong `public/images/`).

---

## 3. Hệ Thống Design Tokens Chuẩn `enjiBIM`

1. **Bảng màu thương hiệu (giữ nguyên 100% từ thiết kế thuần):**
   - Màu cam chủ đạo: `--orange: #f75e1c` (`brand-500`), cam nhấn hover `#d94e13` / `#dd4d12` (`brand-600`), cam chữ tương phản trên nền sáng `#c64c16` / `#b74310`.
   - Màu vàng hổ phách: `--amber: #fd9511`; màu cảnh báo: `--red: #dd2a2c`.
   - Màu chữ chính: `--ink: #32373b`; chữ phụ: `--muted: #637078`.
   - Viền & nền xen kẽ: `--line: #e4e7e9`; `--light: #f7f8fa`.
2. **Hình khối & chuyển động:**
   - Bảo toàn đúng tỷ lệ bo góc từ thiết kế thuần (`6px`–`7px` cho button, `9px`–`14px` cho card/dialog, `10px` cho gallery card, `24px` cho product symbol) — không tự ý thay đổi tỷ lệ hoặc màu sắc.
   - Tôn trọng `@media (prefers-reduced-motion: reduce)` và cơ chế `fx-on` anti-FOUC (gỡ `fx-on` sau `3500ms` nếu JS lỗi để không ẩn nội dung).

---

## 4. Bảo Mật Zero-Trust, CMS Contract & Chống Lộ Dữ Liệu

1. **Chống lộ bảng giá & nội dung nháp:** `shared/content-contract.js` bắt buộc chạy `assertNoConfidentialPricing` và từ chối `approval !== 'approved'` hoặc `SITE_ALLOW_DRAFT=1` khi `LANDING_ENV=production`.
2. **Khóa bí mật & Cổng Lead:**
   - `ENJIBIM_LEAD_SECRET` tối thiểu 32 ký tự, không commit vào Git, không in ra console/log/chat.
   - Staging luôn trả `503` cho mọi POST lead; Production mặc định `LEAD_ACCEPTING=0` cho tới khi qua hết cổng smoke test.
3. **Bảo vệ trang phụ (`/cam-on/` & `/reader.html`):**
   - Cả hai trang bắt buộc có `<meta name="robots" content="noindex,nofollow">`, server gắn `X-Robots-Tag: noindex, nofollow`, loại trừ khỏi `sitemap.xml`.
   - Trang `/cam-on/` không render `downloadUrl` trong DOM nếu người dùng truy cập trực tiếp mà chưa qua submit thành công `POST /api/trial`.
4. **Quét bí mật (`scripts/secret-scan.mjs`):** Chạy tự động trong `npm run ci:gate` trước mọi lần commit.

---

## 5. Quy Tắc Kiểm Duyệt Thị Giác & Cổng Nghiệm Thu (`ci:gate`)

1. **Cổng chất lượng bắt buộc (`npm run ci:gate`):**
   - Thứ tự chạy: `node scripts/secret-scan.mjs` → `npx tsc --noEmit` → `npm run test:cms-build` → `npm run test:runtime` (gồm `tests/governance.test.mjs`) → `npm run preflight`.
   - Bắt buộc **0 lỗi, 0 blocker**.
2. **Mandatory Visual Audit Rule (Phase 3 & Phase 4):**
   - Mọi trang (`/`, `/reader.html`, `/cam-on/`) và modal (`#trialdialog`, `#docdialog`, `#enjiLightbox`) phải được kiểm tra trực quan đối chiếu 1:1 với bản thiết kế gốc trên **5 khung nhìn**: `1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`.
   - Đạt **0 lỗi tràn ngang (`scrollWidth <= innerWidth`)**, menu không vỡ hàng ở `1024px`, thao tác vuốt gallery/sidebar drawer mượt trên mobile.
3. **Cập nhật trạng thái & Commit:**
   - Cập nhật checkbox trong [`docs/04-TASK-BOARD.md`](./docs/04-TASK-BOARD.md) và ghi phiên vào [`docs/07-WORKLOG.md`](./docs/07-WORKLOG.md) trước khi kết thúc.
   - Commit message viết bằng tiếng Anh theo chuẩn Conventional Commits (`feat(...)`, `fix(...)`, `docs(...)`, `refactor(...)`, `test(...)`).
