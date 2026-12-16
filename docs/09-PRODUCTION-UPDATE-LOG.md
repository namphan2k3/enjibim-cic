# 09. Nhật Ký & Quy Trình Update Production Bắt Buộc (`enjibim.vn`)

> [!CAUTION]
> **BẮT BUỘC DÀNH CHO AI & NGƯỜI VẬN HÀNH:**
> - **MỌI lượt làm việc** có thay đổi chạm tới **SQL ERP (`docs/erp/**`), tầng API Proxy (`api/**`, `shared/server-request.js`), Biến môi trường (`.env*`), Script build/release (`scripts/**`), hoặc Cấu hình triển khai Viettel (`deploy/viettel/**`)** **BẮT BUỘC phải ghi bổ sung một mục ngày mới `## [YYYY-MM-DD]` vào Phần 3** bên dưới trước khi push hoặc báo hoàn thành.
> - Tuyệt đối không in, commit hoặc dán giá trị thật của `ENJIBIM_LEAD_SECRET`, `ERP_WORKER_KEY` hay bất kỳ khóa bí mật nào vào tài liệu hoặc chat.

---

## Phần 1: 5 Nguyên Tắc An Toàn Bất Biến Cho Production

1. **Sao lưu phạm vi Marketing trước khi áp SQL ERP:** Luôn sao lưu `mkt_site*`, `mkt_forms`, `mkt_page_revisions`, `mkt_digital_assets` và chạy thử migration trong transaction `ROLLBACK` trước khi áp thật lên CIC ERP.
2. **Không `UPDATE` tay vượt cổng duyệt CMS:** Mọi chỉnh sửa nội dung trên `mkt_site_pages` (`template_key = 'enjibim-v1'`) phải đi qua quy trình `save → submit → approve → publish` để không vi phạm guard và lưu đủ revision.
3. **Đồng bộ `ENJIBIM_LEAD_SECRET` (>= 32 ký tự):** Phải khớp giữa `.env.production` của ERP và `/etc/cic-enjibim-production.env` trên VM (chép trực tiếp trên server, không truyền qua Git/chat).
4. **Giữ `LEAD_ACCEPTING=0` cho tới khi qua Smoke Test:** Chỉ bật `LEAD_ACCEPTING=1` sau khi DNS `enjibim.vn`, chứng chỉ SSL, `/readyz` và smoke test công khai đã đạt; tuyệt đối không chạy `smoke-release.mjs` dạng POST khi cổng lead đang mở.
5. **Chuyển symlink nguyên tử & có phương án hoàn tác:** `release-worker.mjs` chỉ đổi symlink `current` sau khi verify `indexSha256`; luôn giữ các release cũ để hoàn tác tức thì nếu cần.

---

## Phần 2: Mẫu Ghi Đợt Update Production Mới

```markdown
## [YYYY-MM-DD] – <Tóm tắt đợt cập nhật> (Commit `<sha>`)
- **Phạm vi thay đổi:** ...
- **Biến môi trường (`/etc/cic-enjibim-<env>.env` / ERP):** Không đổi / Bổ sung `<BIẾN>`
- **Database / ERP (`docs/erp/**`):** Không đổi / Migration đã áp...
- **Kiểm tra sau Deploy:** `smoke-release.mjs`, `readyz`, xác nhận lead đầu tiên...
```

---

## Phần 3: Lịch Sử Update Ảnh Hưởng Cấu Hình / Hạ Tầng (Mới Nhất Ở Trên)

## [2026-12-16] – Multi-Route Prerender (`/cam-on/**`), Preflight & Local Test Form Fallback
- **Phạm vi thay đổi:**
  - `scripts/prerender.mjs` & `scripts/preflight-release.mjs`: mở rộng prerender và kiểm tra `noindex,nofollow` cho `dist/cam-on/index.html`, `dist/cam-on/dung-thu/index.html`, `dist/cam-on/tu-van/index.html`, `dist/cam-on/tai-lieu/index.html` (tất cả tiếp tục loại trừ khỏi `sitemap.xml` và chặn trong `robots.txt`).
  - `vite.config.ts`: rewrite các đường dẫn `/cam-on/**` trong dev/preview và bổ sung fallback nhận POST JSON trả mã `TEST-*` chỉ kích hoạt ở Vite dev/preview khi chưa có `api/*.js` (không ảnh hưởng `deploy/viettel/server.mjs` hay cơ chế `LEAD_ACCEPTING` trên production).
  - `src/services/leadService.ts`: bổ sung fallback test cho host preview tĩnh ngoài `enjibim.vn` (Vercel / static server) khi `POST /api/*` trả `404/405/501` không phải JSON trước khi Phase 5 kích hoạt `api/*.js` (tự động vô hiệu hóa hoàn toàn trên `(^|\.)enjibim\.vn$` và khi API trả JSON).
  - `src/App.tsx`: `handleOpenManual` luôn mở `#docdialog` để hỗ trợ kiểm thử trọn vẹn luồng điền form → `/cam-on/tai-lieu/` → `/reader.html` trước Go-Live.
- **Lưu ý bắt buộc khi triển khai Phase 5 & Phase 6 (Production):**
  1. Bổ sung đầy đủ `api/_proxy.js` + `api/{consultation,trial,support-doc}.js` với chữ ký HMAC-SHA256 và cổng `LEAD_ACCEPTING`, đồng thời gỡ fallback test cục bộ ở `vite.config.ts` và `src/services/leadService.ts`.
  2. Rà soát lại `handleOpenManual` trong `src/App.tsx` (bật lại bypass `hasManualAccessSession()` nếu muốn người dùng đã điền form mở thẳng `/reader.html`).
  3. Cập nhật `deploy/viettel/server.mjs` (Phase 6) rewrite đủ `/cam-on/`, `/cam-on/dung-thu/`, `/cam-on/tu-van/`, `/cam-on/tai-lieu/` kèm `X-Robots-Tag: noindex, nofollow`, đồng thời xác thực cookie `HttpOnly` ký HMAC (`enjibim_thanks_token`) do `api/*.js` cấp và trả `302` về `/` nếu truy cập thẳng bằng URL để bảo vệ độ chính xác đo lường lead.
- **Biến môi trường (`/etc/cic-enjibim-<env>.env` / ERP):** Không đổi.
- **Database / ERP (`docs/erp/**`):** Không đổi; giữ nguyên kế hoạch 3 form `enjibim-consultation`, `enjibim-trial`, `enjibim-support` ở Phase 5.
- **Kiểm tra sau thay đổi:** `npm run build` và `npm run ci:gate` PASS 100% (`test:cms-build` 4/4 PASS, `governance` 7/7 PASS, `preflight` 0 BLOCKER); kiểm thử E2E cả 3 form trên Vite preview tại `http://127.0.0.1:4175/`.

## [2026-12-15] – Phase 2: Thiết lập CMS Content Contract (`enjibim-v1`), Prerender SEO & Preflight Gate
- **Phạm vi thay đổi:** Bổ sung `shared/content-contract.js` (`assertNoConfidentialPricing`, validate URL & schema `enjibim-v1`), `scripts/prepare-content.mjs`, `scripts/prerender.mjs`, `scripts/verify-cms-build.mjs`, `scripts/preflight-release.mjs` và cập nhật `package.json` (`build`, `test:cms-build`, `preflight`, `ci:gate`).
- **Biến môi trường liên quan:** `SITE_SNAPSHOT_FILE`, `SITE_CONTENT_URL` (bắt buộc `https://`), `SITE_ALLOW_DRAFT` (bị chặn trên `LANDING_ENV=production`), `SITE_PUBLIC_ORIGIN` (mặc định `https://enjibim.vn`).
- **Database / ERP:** Chưa áp SQL; cấu trúc `template: 'enjibim-v1'` và `TRIAL_THANKS.installers[]` đã sẵn sàng khớp bộ migration Phase 5.
- **Kiểm tra sau thay đổi:** `npm run build` và `npm run ci:gate` đạt 100% (`verify-cms-build` 4/4 PASS, `governance` 7/7 PASS, `preflight` 0 BLOCKER).

## [2026-12-15] – Phase 1: Khởi tạo kịch bản Build MPA, Self-Host `pdfjs-dist` & Quét Bí Mật (`scripts/`)
- **Phạm vi thay đổi:** Bổ sung `vite.config.ts` (MPA 3 entries + rewrite `/cam-on` → `/thank-you.html`), `scripts/copy-pdfjs.mjs` (đóng gói local `pdfjs-dist@4.10.38` sang `public/pdfjs/`), `scripts/secret-scan.mjs`, và `tests/governance.test.mjs`.
- **Biến môi trường (`/etc/cic-enjibim-<env>.env` / ERP):** Chưa tạo `.env` thực; `vite.config.ts` đọc các tiền tố `ERP_`, `LEAD_`, `ENJIBIM_` và hỗ trợ `VITE_BASE_PATH`, `CMS_LOCAL_PREVIEW`.
- **Database / ERP:** Chưa chạm SQL ERP.
- **Kiểm tra sau thay đổi:** `npm run ci:gate` đạt 100% (0 secret findings, `tsc` sạch, 7/7 governance tests pass, `vite build` sinh đủ 3 HTML entries + `dist/pdfjs/`).

## [2026-12-15] – Khởi tạo quy hoạch hạ tầng, tên miền & biến môi trường (`Phase 0`)
- **Phạm vi thay đổi:** Chốt tên miền chính thức `https://enjibim.vn` (staging `https://staging.enjibim.vn`), luồng `/api/trial` → `/cam-on/`, và bộ tài liệu kiến trúc + governance (`AGENTS.md`, `docs/01..09`). Chưa khởi tạo code runtime hay chạy SQL lên ERP.
- **Biến môi trường dự kiến trên VM Viettel (`/etc/cic-enjibim-<env>.env` & `...-worker.env`):**
  - `LANDING_ENV` (`staging` | `production`)
  - `PORT` *(cấu hình sau khi kiểm tra port trống trên VM bằng `ss -tulpn`)*
  - `SITE_PUBLIC_ORIGIN` (`https://staging.enjibim.vn` | `https://enjibim.vn`)
  - `LEAD_ACCEPTING=0` (chỉ bật `1` ở production khi go-live)
  - `ERP_API_ORIGIN`, `ENJIBIM_LEAD_SECRET` (>= 32 ký tự), `TRUSTED_PROXY_IPS=127.0.0.1`
  - `ERP_INTERNAL_URL`, `ERP_WORKER_KEY`, `ERP_TARGET_ID`, `VITE_CMS_PREVIEW_ORIGINS`, `VITE_BS3_ERP_ORIGIN`
- **Database / ERP:** Chưa áp SQL; dự kiến ở Phase 5 sẽ bàn giao `01_enjibim_asset_and_forms.sql` (`site_key = 'cic-ldp-enjibim'`, 3 form `enjibim-consultation`, `enjibim-trial`, `enjibim-support`) và `02_enjibim_release_targets.sql` (`template_key = 'enjibim-v1'`).
- **Kiểm tra:** Kiểm chứng 17/17 tệp asset trong `public/` hợp lệ; chưa có code thực thi.
