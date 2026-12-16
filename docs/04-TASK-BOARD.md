# 04. Task Board Dự Án enjiBIM Landing (`cic-ldp-enjibim`)

**Giai đoạn hiện tại:** Hoàn tất Phase 4 (Online PDF Reader `/reader.html` & Trang Cảm ơn `/cam-on/` + Visual Audit 5 khung nhìn) → Sẵn sàng bước sang **Phase 5: Lớp API Proxy HMAC-SHA256, SQL Migration ERP & Runtime Tests**  
**Ký hiệu:** ⬜ Chưa làm · 🔄 Đang làm · ✅ Hoàn thành

---

## Các Mốc Kiểm Soát Lớn (Milestones)

- **Mốc 0 (Phase 0):** Phân tích `index.html`/`reader.html` & `cic-ldp-enjicad`, tải 17 asset vào `public/`, chốt `enjibim.vn`, i18n extensible, luồng `/cam-on/`, hoàn thiện `AGENTS.md` + 9 tài liệu chuẩn → ✅ **HOÀN THÀNH**
- **Mốc 1 (Phase 1):** Khởi tạo Base Vite 6 MPA (3 entries), Tailwind Design Tokens, sao lưu bản thuần vào `docs/prototype/`, cổng `secret-scan` & `governance.test.mjs` → ✅ **HOÀN THÀNH**
- **Mốc 2 (Phase 2):** CMS Content Contract (`enjibim-v1`), `defaults.vi.json` + cấu trúc i18n, Prerender SSR + inline CSS + JSON-LD + `preflight-release.mjs` → ✅ **HOÀN THÀNH**
- **Mốc 3 (Phase 3):** Hoàn thiện UI Landing Page (`/`) khớp 1:1 thiết kế gốc + CMS Live Preview (`?cms-preview=1`) + BS3 Widget + Visual Audit 5 khung nhìn → ✅ **HOÀN THÀNH**
- **Mốc 4 (Phase 4):** Online PDF Reader (`/reader.html` self-host `pdfjs-dist`) & Trang Cảm ơn Tải bộ cài (`/cam-on/`) → ✅ **HOÀN THÀNH**
- **Mốc 5 (Phase 5):** Lớp API Proxy HMAC-SHA256 (`/api/consultation`, `/api/trial`, `/api/support-doc`), bộ migration SQL ERP (`docs/erp/`), Runtime Tests & `npm run ci:gate` xanh 100% → ⬜ **TIẾP THEO**
- **Mốc 6 (Phase 6):** Đóng gói `deploy/viettel/`, cấu hình `PORT` trên VM Viettel, kiểm thử Staging/Loopback, cắt DNS `enjibim.vn` & mở cổng Lead có kiểm soát → ⬜ Chưa bắt đầu

> **Quy tắc Kiểm duyệt Giao diện Bắt buộc (Mandatory Visual Audit Rule):**
> - Mọi trang ở Phase 3 & Phase 4 không chỉ pass `npm run ci:gate` mà **BẮT BUỘC** phải đối chiếu trực quan 1:1 với bản gốc (`docs/prototype/index.raw.html`, `docs/prototype/reader.raw.html`) trên **5 khung nhìn**: `1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`.
> - Đạt **0 lỗi tràn ngang (`scrollWidth <= innerWidth`)**, hoạt động chuẩn với `prefers-reduced-motion: reduce`, giữ nguyên bảng màu `#f75e1c` / `#32373b` và tỷ lệ bo góc gốc.

---

## Phase 0: Chuẩn Bị Tài Nguyên, Kiến Trúc & Governance (Hoàn thành ✅)
- [x] ✅ Kiểm kê 100% cấu trúc 10 section + 3 dialog trong `index.html` và trình đọc PDF `reader.html`.
- [x] ✅ Phân tích kiến trúc chuẩn từ `cic-ldp-enjicad` (Vite MPA, React 19, esbuild prerender, HMAC proxy, atomic release worker).
- [x] ✅ Tải đủ 17 tệp asset vào `public/` từ `https://enjibim-demo.vercel.app/` (10 ảnh `1..10.png`, `manual-demo.pdf`, `enjiadc.ico`), 2 ảnh Pexels local, giải mã logo SVG/WebP và sao chép `logo-enjicad.png`; kiểm chứng 17/17 tệp hợp lệ magic bytes.
- [x] ✅ Chốt các quyết định lõi: tên miền `https://enjibim.vn`, kiến trúc i18n sẵn sàng mở rộng, luồng dùng thử gửi lead ERP → `/cam-on/` tải file, port Viettel cấu hình sau qua env `PORT`.
- [x] ✅ Thiết lập hệ thống tài liệu chặt chẽ: `AGENTS.md`, `docs/README.md`, `docs/01..09`.
- [ ] ⬜ *(Trước Go-Live)* Tạo ảnh chia sẻ OG `public/enjibim-share.png` (1200×630), chốt xử lý nhãn `GstarBIM` và thu thập `downloadUrl` / `fileName` / `fileSize` bộ cài enjiBIM thật (nếu có khi ra mắt).

---

## Phase 1: Khởi Tạo Dự Án & Hạ Tầng Build (`Vite MPA` + `Governance Gate`) (Hoàn thành ✅)
- [x] ✅ Sao lưu nguyên trạng `index.html` → `docs/prototype/index.raw.html` (`151464 B`) và `reader.html` → `docs/prototype/reader.raw.html` (`21752 B`).
- [x] ✅ Tạo `package.json`, `tsconfig.json`, `postcss.config.js`, `tailwind.config.js` (Design Tokens `enjiBIM`), `.gitignore`.
- [x] ✅ Tạo `vite.config.ts` cấu hình MPA 3 entries (`index.html`, `reader.html`, `thank-you.html`), middleware `landingApi`, rewrite `/cam-on` → `/thank-you.html`, và `scripts/copy-pdfjs.mjs` copy `pdfjs-dist@4.10.38` sang `public/pdfjs/`.
- [x] ✅ Tạo `scripts/secret-scan.mjs`, `tests/governance.test.mjs` (7/7 PASS) và chạy `npm run ci:gate` (secret-scan + `tsc --noEmit` + `governance.test.mjs` + `vite build`) thành công.

---

## Phase 2: CMS Content Contract, i18n Extensible & Prerender Pipeline (Hoàn thành ✅)
- [x] ✅ Tạo `shared/content-contract.js` + `shared/content-contract.d.ts` (`template: 'enjibim-v1'`, `assertNoConfidentialPricing`, validate `TRIAL_THANKS.installers[]` & URL an toàn).
- [x] ✅ Tạo `src/content/defaults.vi.json` (100% nội dung gốc đã làm sạch rác prototype), `src/content/uiCopy.ts`, `src/content/cms-runtime.ts` (hỗ trợ `locales` sẵn sàng mở rộng `en`/`cn`).
- [x] ✅ Tạo `scripts/prepare-content.mjs`, `scripts/prerender.mjs` (render `dist/index.html`, inline CSS, canonical `https://enjibim.vn/`, 3 JSON-LD `SoftwareApplication` + `Organization` + `FAQPage`, `robots.txt`, `sitemap.xml`, `dist/cam-on/index.html`, `release.json` có `indexSha256`).
- [x] ✅ Tạo `scripts/verify-cms-build.mjs` (4/4 test PASS), `scripts/preflight-release.mjs` (0 BLOCKER) và tích hợp đầy đủ vào `npm run ci:gate`.

---

## Phase 3: Xây Dựng UI Landing Page (`/`) & Visual Audit (Hoàn thành ✅)
- [x] ✅ Xây dựng `src/App.tsx` (CMS Live Preview `?cms-preview=1` + BS3 AI Widget `data-site="cic-ldp-enjibim"`), `src/styles/landing.css` (1:1 bản thuần), `src/index.css`, `src/lib/motion.ts` (`fx-on` anti-FOUC).
- [x] ✅ Xây dựng `Navbar.tsx`, `HeroSection.tsx`, `ExchangeSection.tsx` + `DataFlowDiagram.tsx` (16 node SVG + packet animation + replay), `WorkflowStrip.tsx`.
- [x] ✅ Xây dựng `OverviewSection.tsx`, `FeaturesGallerySection.tsx` + `GalleryCard.tsx` (4 card gallery, touch swipe, `.enji-flip`), `ImageLightbox.tsx`, `EcosystemSection.tsx`.
- [x] ✅ Xây dựng `SupportSection.tsx`, `VersionsSection.tsx`, `ContactSection.tsx`, `FaqSection.tsx`, `Footer.tsx`, `TrialModal.tsx`, `SupportDocModal.tsx` (bảo toàn đúng bố cục bản thuần).
- [x] ✅ Viết `src/services/marketingTouch.ts` (`cic_enjibim_touch`) & `src/services/leadService.ts`.
- [x] ✅ Hoàn thành Visual Audit 1:1 qua Chrome DevTools MCP trên 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`): 25/25 ảnh tải sạch, 0 tràn ngang, 0 lỗi console, khắc phục xong xung đột Tailwind `.outline` trên `.button.outline`.

---

## Phase 4: Online PDF Reader (`/reader.html`) & Trang Cảm Ơn (`/cam-on/`) (Hoàn thành ✅)
- [x] ✅ Dựng `reader.html` + `src/reader/` (`ReaderApp.tsx`, `ReaderGate.tsx`, `ReaderToolbar.tsx`, `ReaderSidebar.tsx`, `ReaderStage.tsx`, `TocHotspots.tsx`, `pdfEngine.ts`, `reader.css`) dùng `pdfjs-dist` local (`/pdfjs/pdf.worker.min.mjs`, `/pdfjs/cmaps/`, `/pdfjs/standard_fonts/`), loại bỏ hoàn toàn CDN ngoài và `fetch('/index.html')`.
- [x] ✅ Dựng `thank-you.html` + `src/thank-you/` (`ThankYouApp.tsx`, `thank-you.css`): gate `sessionStorage.enjibim_trial_thanks`, tải bộ cài từ `TRIAL_THANKS.installers[]`, fallback chờ CSKH khi `downloadUrl` rỗng, nút đọc nhanh `/reader.html`, `noindex, nofollow`, hook sự kiện `#trialdialog` trên `src/App.tsx`.
- [x] ✅ Visual Audit cho cả `/reader.html` và `/cam-on/` trên 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`) cả trạng thái Gate lẫn đã mở khóa; luồng E2E từ `/?cms-preview=1` qua `#docdialog` và `#trialdialog`.

---

## Phase 5: Lớp API Proxy, Tích Hợp CIC ERP & Cổng `ci:gate`
- [ ] ⬜ Triển khai `shared/server-request.js`, `api/_proxy.js` (`ENJIBIM_LEAD_SECRET`, `ipHash`, `LEAD_ACCEPTING` gate, cấp cookie `HttpOnly` ký HMAC `enjibim_thanks_token` TTL 15 phút gắn `formType` + `submissionId`).
- [ ] ⬜ Triển khai `api/consultation.js`, `api/trial.js`, `api/support-doc.js` (tự động thay thế fallback test cục bộ trong `vite.config.ts` và gỡ fallback `404/405/501` trên non-`enjibim.vn` trong `src/services/leadService.ts`).
- [ ] ⬜ Rà soát hành vi `handleOpenManual` trong `src/App.tsx` trước Go-Live (hiện tại luôn mở `#docdialog` để phục vụ test form tài liệu → `/cam-on/tai-lieu/` → `/reader.html`; trên production cân nhắc bật lại bypass `hasManualAccessSession()` nếu muốn người dùng đã điền form mở thẳng `/reader.html`).
- [ ] ⬜ Soạn SQL mẫu bàn giao ERP trong `docs/erp/` (`01_enjibim_asset_and_forms.sql`, `02_enjibim_release_targets.sql`).
- [ ] ⬜ Viết test suite `tests/` (`proxy.test.mjs`, `server.test.mjs`, `release-worker.test.mjs`, `helpers.mjs`).
- [ ] ⬜ Chạy `npm run ci:gate` (`secret-scan` + `tsc` + `test:cms-build` + `test:runtime` + `preflight`) đạt 100% PASS.

---

## Phase 6: Đóng Gói Viettel Cloud, Smoke Test & Go-Live (`https://enjibim.vn`)
- [ ] ⬜ Hoàn thiện `deploy/viettel/` (`server.mjs` rewrite đủ `/cam-on/`, `/cam-on/dung-thu/`, `/cam-on/tu-van/`, `/cam-on/tai-lieu/` kèm `X-Robots-Tag: noindex, nofollow` và chặn truy cập trực tiếp không có cookie `enjibim_thanks_token` bằng HTTP `302` về form gốc, `release-worker.mjs`, `systemd/`, `apache/`, `env/` để biến `PORT` cấu hình sau, `scripts/*.sh`).
- [ ] ⬜ Viết `scripts/smoke-release.mjs` (kiểm tra `/`, `/reader.html`, `/cam-on/`, không POST khi cổng lead đang mở).
- [ ] ⬜ Thực hiện checklist Go-Live theo 3 cổng: ERP (Cổng A) → Staging VM (Cổng B) → Production VM & cắt DNS `enjibim.vn` (Cổng C) → bật `LEAD_ACCEPTING=1` và xác minh lead thật đầu tiên của 3 form; ghi nhận đầy đủ vào `docs/09-PRODUCTION-UPDATE-LOG.md`.
