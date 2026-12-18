# 07. Nhật Ký Phiên Làm Việc Bắt Buộc (`Worklog`)

> **QUY TẮC BẮT BUỘC (`AGENTS.md` Mục 0):**
> Mọi phiên làm việc của AI hoặc Developer có tạo/sửa tệp trong dự án (ngay từ giai đoạn Docs & Mockup, không đợi đến Production) **BẮT BUỘC phải chèn 1 mục mới lên đầu Phần 2** dưới đây trước khi kết thúc task hoặc tạo commit.

---

## Phần 1: Mẫu Ghi Nhật Ký Chuẩn

```markdown
## [YYYY-MM-DD HH:mm] – <Phase / Mã Task>: <Tóm tắt ngắn gọn công việc>
- **Mục tiêu phiên:** ...
- **Các tệp tạo mới / chỉnh sửa chính:** ...
- **Kết quả kiểm chứng (`ci:gate` & Visual Audit):** ...
- **Quyết định phát sinh / Việc tiếp theo:** ...
```

---

## Phần 2: Lịch Sử Các Phiên Làm Việc (Mới Nhất Ở Trên)

## [2026-12-18 15:35] – Prototype: Phác thảo HTML tương tác `help.enjibim.vn` theo đúng Design Tokens `enjiBIM`
- **Mục tiêu phiên:** Tạo file preview HTML có thể tương tác (`Trang chủ Help` + `Bài viết mở từ F1` + tìm kiếm `Ctrl+K`) cho `help.enjibim.vn`, dùng đúng design tokens `#f75e1c` / `#32373b` / `#637078` / `#f7f8fa` / `#e4e7e9`, không mang phong cách AI trang trí thừa, chụp ảnh kiểm chứng trên desktop và cửa sổ WebView hẹp `480px`.
- **Các tệp tạo mới / chỉnh sửa chính:** `docs/prototype/help-preview.html`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Visual Capture & Git):** `npm run ci:gate` PASS; chụp kiểm chứng 3 khung (`Trang chủ 1440px`, `Bài viết F1 1440px`, `WebView 480px`), ảnh SVG logo & `9.png` tải đủ, **0 lỗi console**, **0 tràn ngang**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:** Chờ phản hồi của người dùng về layout phác thảo `help.enjibim.vn` trước khi dựng dự án tài liệu chính thức (VitePress / Astro Starlight).

## [2026-12-16 16:00] – Layout & Nav Order: Đưa `FAQ` lên trước form `Liên hệ`
- **Mục tiêu phiên:** Đặt khối câu hỏi thường gặp `#faq` ngay trước form tư vấn `#contact` và đồng bộ thứ tự `... → Phiên bản → FAQ → Liên hệ` trên thanh điều hướng.
- **Các tệp tạo mới / chỉnh sửa chính:** `src/App.tsx`, `src/content/defaults.vi.json`, `src/content/published.json`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser Check & Git):** `npm run build` & `npm run ci:gate` PASS; Chrome DevTools xác nhận `faqBeforeContact: true` (`faqTop < contactTop`), `#nav` theo đúng thứ tự kết thúc bằng `Phiên bản → FAQ → Liên hệ`, **0 lỗi console**, **0 tràn ngang**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:** Giữ `vite preview` chạy tại `http://127.0.0.1:4175/`.

## [2026-12-16 14:56] – UI Cleanup: Ẩn nút download/dùng thử nổi `.enji-fab-trial`
- **Mục tiêu phiên:** Gỡ nút download/dùng thử nổi góc dưới-trái khỏi landing page và dọn CSS + copy key không dùng.
- **Các tệp tạo mới / chỉnh sửa chính:** `src/App.tsx`, `src/styles/landing.css`, `src/content/uiCopy.ts`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser Check & Git):** `npm run build` & `npm run ci:gate` PASS; Chrome DevTools xác nhận `.enji-fab-trial` không còn trong DOM (`fabPresent: false`), **0 lỗi console**, **0 tràn ngang**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:** Giữ `vite preview` chạy tại `http://127.0.0.1:4175/`.

## [2026-12-16 13:52] – UI Cleanup: Gỡ dòng nguồn `"Ảnh minh họa / Pexels ↗"` & nút `"↻ Xem lại hiệu ứng"`
- **Mục tiêu phiên:** Bỏ chữ `"Ảnh minh họa / Pexels ↗"` ở cuối ảnh Hero/Contact và ẩn nút `"↻ Xem lại hiệu ứng"` dưới sơ đồ trao đổi dữ liệu.
- **Các tệp tạo mới / chỉnh sửa chính:** `src/content/defaults.vi.json` (`HERO.creditLabel/Href: ""`, `CONTACT.creditLabel/Href: ""`, `EXCHANGE.replayLabel: ""`), `src/content/published.json`, `src/components/DataFlowDiagram.tsx` (không render `.flow-replay` khi `replayLabel` rỗng), `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser Check & Git):** `npm run build` & `npm run ci:gate` PASS; Chrome DevTools xác nhận `.hero-credit`, `.contact-credit`, `.flow-replay` đều `0`, không còn chữ `Pexels`, **0 lỗi console**, **0 tràn ngang**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:** Giữ `vite preview` chạy tại `http://127.0.0.1:4175/`.

## [2026-12-16 13:42] – One-Time Ticket Guard: Hủy vé trang cảm ơn sau khi rời trang & siết `reader.html` preview
- **Mục tiêu phiên:**
  - Khắc phục việc cùng một tab sau khi gửi form vẫn còn session 30 phút nên gõ lại URL `/cam-on/**` vẫn vào lại được; chuyển sang cơ chế vé dùng 1 lần (`pagehide` + xóa sạch khi về `/`) và siết `ReaderApp.tsx` chỉ mở `?cms-preview=1` bên trong iframe.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/services/leadService.ts`: thêm `clearFormThanksSession` & `clearAllFormThanksSessions`.
  - `src/thank-you/ThankYouApp.tsx`: hủy vé `formType` qua sự kiện `pagehide` khi người dùng rời/reload trang cảm ơn.
  - `src/App.tsx`: xóa sạch mọi vé cảm ơn còn sót khi mount hoặc `pageshow` tại `/`.
  - `src/reader/ReaderApp.tsx`: thêm điều kiện `window.self !== window.top` cho `?cms-preview=1`.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Same-Tab Security Test & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7 gồm `ReaderApp.tsx <= 450` dòng, `preflight` 0 blocker).
  - Chrome DevTools trên `http://127.0.0.1:4175/`: `/reader.html?cms-preview=1` trực tiếp bị `ReaderGate` chặn (`pageSheets: 0`); gửi `#lead` sang `/cam-on/tu-van/` thành công, quay lại `/` rồi truy cập thẳng `/cam-on/tu-van/` trong **cùng tab** bị đẩy ngay về `/#contact`, **0 lỗi console**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng test.

## [2026-12-16 13:28] – Security & Conversion Integrity: Chặn truy cập thẳng URL `/cam-on/**` & chống trùng đếm lead
- **Mục tiêu phiên:**
  - Bảo đảm các trang cảm ơn (`/cam-on/`, `/cam-on/dung-thu/`, `/cam-on/tu-van/`, `/cam-on/tai-lieu/`) không thể truy cập hoặc giả mạo trực tiếp qua URL, đồng thời chống bắn trùng sự kiện đo chuyển đổi khi F5.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/services/leadService.ts`: siết `readFormThanksSession` (bắt buộc có `submissionId`, khớp `formType`, giới hạn TTL 30 phút `THANK_YOU_SESSION_TTL_MS`, tự xóa session sai/hết hạn) và thêm `claimLeadConversionTracking` khử trùng theo `formType:submissionId`.
  - `src/thank-you/ThankYouApp.tsx`: bỏ `?form=` override, chỉ cho phép `?cms-preview=1` bên trong iframe (`window.self !== window.top`), đọc session đồng bộ ngay lần render đầu, tự động điều hướng `window.location.replace(...)` về form tương ứng nếu truy cập thẳng URL, và chỉ bắn `enjibim_lead_conversion` / `enjibim_thankyou_view` 1 lần cho mỗi `submissionId` thật.
  - `docs/08-SECURITY-AND-SEO-ROADMAP.md`, `docs/04-TASK-BOARD.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`, `docs/07-WORKLOG.md`: tài liệu hóa kiến trúc bảo vệ 2 lớp (Client + Server `HttpOnly` signed cookie `enjibim_thanks_token` + HTTP `302` ở Phase 5/6).
- **Kết quả kiểm chứng (`ci:gate`, Security Browser Tests & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Chrome DevTools trên `http://127.0.0.1:4175/`: truy cập thẳng `/cam-on/dung-thu/`, `/cam-on/tu-van/`, `/cam-on/dung-thu/?cms-preview=1` đều tự điều hướng ngay về `/#trialdialog` / `/#contact`; gửi form thật chuyển sang trang cảm ơn bình thường, reload F5 giữ nguyên nội dung nhưng không ghi trùng `enjibim_tracked_leads`, **0 lỗi console**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng kiểm tra; triển khai Lớp 2 server-side `enjibim_thanks_token` ở Phase 5/6.

## [2026-12-16 13:22] – Form Test Fix: Mở fallback chuyển trang cảm ơn khi chạy trên host preview tĩnh (Vercel) trước Phase 5
- **Mục tiêu phiên:**
  - Khắc phục tình trạng điền & gửi form trên host preview tĩnh (như Vercel khi chưa triển khai `api/*.js` ở Phase 5) bị nhận `404`/`405` non-JSON và không điều hướng sang `/cam-on/**`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/services/leadService.ts`: trong `postJson`, nếu host KHÔNG thuộc `(^|\.)enjibim\.vn$` và `POST /api/*` trả `404`/`405`/`501` không phải JSON (`!contentType.includes('application/json')`), trả `{ ok: true, submissionId: 'TEST-...' }` để lưu session và chuyển trang cảm ơn bình thường.
  - `docs/04-TASK-BOARD.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser E2E & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Test E2E trên `http://127.0.0.1:4175/`: cả submit chuẩn qua Vite preview (`#lead` → `/cam-on/tu-van/`) và submit mô phỏng `404 text/html` như static host (`#trialdialog` → `/cam-on/dung-thu/` với mã `TEST-`) đều chuyển trang thành công, **0 lỗi console**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi triển khai Phase 5.

## [2026-12-16 11:46] – Navigation: Bổ sung đủ `Phiên bản`, `Liên hệ`, `FAQ` vào menu theo đúng thứ tự trang
- **Mục tiêu phiên:**
  - Thêm 3 mục còn lại (`Phiên bản`, `Liên hệ`, `FAQ`) vào `NAV.items` theo đúng thứ tự từ trên xuống của các section trên trang (`Tương thích` → `Tổng quan` → `Ứng dụng` → `Sản phẩm` → `Trung tâm hỗ trợ` → `Phiên bản` → `Liên hệ` → `FAQ`), giữ thanh menu desktop 1 dòng gọn ở cả `1440×900` và `1024×768`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json` & `src/content/published.json`: cập nhật `NAV.items` lên 8 mục đúng thứ tự section.
  - `src/styles/landing.css`: tinh chỉnh khoảng cách `.nav`/`.navlinks` và breakpoint `1220px` + `960px` (chuyển hamburger sạch từ `<= 960px` để không rớt dòng trên tablet).
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, 5-Viewport Audit & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Audit 5 khung nhìn trên `http://127.0.0.1:4175/`: `1440×900` (`singleRow: true`, `maxHeight: 34`) & `1024×768` (`singleRow: true`, `maxHeight: 31`, `ctaRight: 971`) đều nằm gọn 1 dòng; `768×1024`, `375×812`, `360×740` chuyển menu `☰` sạch, **0 tràn ngang**, **0 lỗi console**; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi chuyển sang Phase 5.

## [2026-12-16 11:43] – UI Polish: Tăng nhẹ kích thước nút nổi góc trái (`60×60px`)
- **Mục tiêu phiên:** Tăng nhẹ kích thước nút tròn dùng thử `.enji-fab-trial` từ `52×52px` lên `60×60px` (icon `26×26px`) để dễ quan sát và bấm hơn trên desktop.
- **Các tệp tạo mới / chỉnh sửa chính:** `src/styles/landing.css`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser Check & Git):** `npm run build` & `npm run ci:gate` PASS; Chrome DevTools đo đúng `60×60px` (`left: 22`), `0` lỗi console, `0` tràn ngang; đã commit & push lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:** Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra.

## [2026-12-16 11:40] – UI Cleanup: Đưa nút nổi dùng thử sang góc trái dạng icon tối giản & bỏ mục Dùng thử khỏi menu
- **Mục tiêu phiên:**
  - Chuyển `.enji-fab-trial` sang góc dưới-trái (`left: 22px; bottom: 24px;`) dạng nút tròn tối giản chỉ gồm icon (`52×52px`, có `title`/`aria-label`), đồng thời bỏ mục `"Dùng thử"` khỏi thanh điều hướng `NAV.items`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json` & `src/content/published.json`: bỏ `{ id: "trial", label: "Dùng thử", href: "#trialdialog" }` khỏi `NAV.items`.
  - `src/App.tsx` & `src/styles/landing.css`: cập nhật `.enji-fab-trial` sang góc dưới-trái dạng tròn icon-only `52×52px` (tự ẩn từ `<= 960px` cho mobile).
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate`, Browser Check & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Chrome DevTools trên `http://127.0.0.1:4175/`: menu còn 5 mục (`Tương thích`, `Tổng quan`, `Ứng dụng`, `Sản phẩm`, `Trung tâm hỗ trợ`), `.enji-fab-trial` hiển thị góc dưới-trái `52×52px` (`left: 22, bottomGap: 24`), bấm mở `#trialdialog`, tự ẩn ở mobile `375×812`, **0 lỗi console**, **0 tràn ngang**.
  - Đã commit & push đầy đủ các thay đổi (nhãn `"Ảnh minh họa"`, nhu cầu `"Đăng ký dùng thử"`, nút nổi icon bên trái, bỏ Dùng thử khỏi menu) lên `origin/main`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi chuyển sang Phase 5.

## [2026-12-16 11:36] – UX & Lead Options: Thêm nhu cầu `"Đăng ký dùng thử"` và khôi phục nút nổi `"Dùng thử 30 ngày"`
- **Mục tiêu phiên:**
  - Bổ sung lựa chọn `"Đăng ký dùng thử"` vào dropdown `Nhu cầu` của form tư vấn `#lead` (kèm nội dung 4 bước riêng trên `/cam-on/tu-van/`) và khôi phục nút nổi `.enji-fab-trial` (`Dùng thử 30 ngày`) ở góc dưới-phải desktop.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json` & `src/content/published.json`: bổ sung `"Đăng ký dùng thử"` vào `CONTACT.needs`.
  - `src/content/thankYouVariantsCopy.ts`: thêm `optionOverrides['Đăng ký dùng thử']` với 4 bước hướng dẫn nhận bộ cài, mở modal dùng thử và đọc tài liệu.
  - `src/content/uiCopy.ts`, `src/App.tsx`, `src/styles/landing.css`: khôi phục `floatingTrialLabel`, nút `.enji-fab-trial.fx-btn.fx-shine.fx-pulse` trên desktop (tự ẩn từ `<= 960px` để nhường cho `MobileActionBar`).
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Chrome DevTools trên `http://127.0.0.1:4175/`: nút `.enji-fab-trial` hiển thị ở `1440×900`, bấm mở `#trialdialog` (`dialogOpenedFromFab: true`), tự ẩn trên mobile `375×812` (`display: none`); gửi `#lead` chọn `"Đăng ký dùng thử"` chuyển hướng tới `/cam-on/tu-van/` với badge `Nhu cầu đã chọn: Đăng ký dùng thử` và 4 bước hướng dẫn dùng thử, **0 lỗi console**, **0 tràn ngang**.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng kiểm tra.

## [2026-12-16 11:32] – UI Polish: Gắn nhãn `"Ảnh minh họa"` cho 4 ảnh upload minh họa trong Gallery & Lightbox
- **Mục tiêu phiên:**
  - Gắn nhãn `"Ảnh minh họa"` tinh gọn lên đúng 4 ảnh minh họa người dùng gửi (`arch-concept-3d.jpg`, `interior-dining-living.jpg`, `interior-wood-lounge.jpg`, `vis-workstation-3d.jpg`) ở góc dưới-phải khung ảnh gallery và cạnh tiêu đề trong lightbox, không hiển thị trên các ảnh chụp phần mềm enjiBIM thật.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json` & `src/content/published.json`: thêm trường `credit` (`"Ảnh minh họa"` cho 4 ảnh minh họa, `""` cho ảnh chụp giao diện phần mềm).
  - `src/components/GalleryCard.tsx`, `src/components/ImageLightbox.tsx`, `src/styles/landing.css`: render `.enji-shot-badge` và `.enji-lightbox-badge`.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Visual Audit):**
  - `npm run build` & `npm run ci:gate`: PASS (0 secret, 0 lỗi `tsc`, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Chrome DevTools trên `http://127.0.0.1:4175/#features`: kiểm chứng nhãn `"Ảnh minh họa"` xuất hiện sắc nét ở góc dưới-phải trên `arch-concept-3d.jpg`, `interior-dining-living.jpg`, `vis-workstation-3d.jpg` và cạnh tiêu đề lightbox (`Phối cảnh ngoại thất công trình kiến trúc`), ẩn hoàn toàn trên ảnh phần mềm `9.png`, **0 lỗi console**, **0 lỗi tràn ngang** (`1440×900` & `375×812`).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trực tiếp.

## [2026-12-16 11:25] – Testability Note, Phase 5/6 Docs & Initial GitHub Push (`enjibim-cic`)
- **Mục tiêu phiên:**
  - Giữ `#docdialog` luôn mở được để người dùng test đồng thời cả 3 form và 3 trang cảm ơn + trình đọc tài liệu, ghi chú rõ đầu việc cần chuyển đổi khi lên Production Phase 5/6 vào `docs/`, khởi tạo `README.md` và đẩy mã nguồn lên GitHub `namphan2k3/enjibim-cic`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/App.tsx`: bỏ điều kiện short-circuit `hasManualAccessSession()` trong `handleOpenManual` để `#docdialog` luôn mở khi bấm đọc tài liệu trong giai đoạn test.
  - `docs/04-TASK-BOARD.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`, `docs/07-WORKLOG.md`: ghi chú rõ việc thay fallback test cục bộ bằng `api/*.js` Phase 5, rà soát `handleOpenManual` trước Go-Live và rewrite đủ 4 đường dẫn `/cam-on/**` trong `deploy/viettel/server.mjs` Phase 6.
  - `README.md`: tài liệu mở đầu kho mã nguồn `# enjibim-cic`.
- **Kết quả kiểm chứng (`ci:gate` & Git):**
  - `npm run build` & `npm run ci:gate`: PASS (0 secret, 0 lỗi `tsc`, `test:cms-build` 4/4, `governance.test.mjs` 7/7, `preflight` 0 blocker).
  - Đã khởi tạo Git branch `main`, commit sạch (không kèm `node_modules/`, `dist/`, `.env*`, `public/pdfjs/`), và push lên `https://github.com/namphan2k3/enjibim-cic.git`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để tiếp tục test UI/UX trước khi triển khai Phase 5 (`api/_proxy.js` & SQL ERP).

## [2026-12-16 11:20] – Forms & Thank You Experience: Cho phép test submit cả 3 form + thiết kế 3 trang cảm ơn theo từng lựa chọn (chuẩn IDEA StatiCa)
- **Mục tiêu phiên:**
  - Mở chế độ test submit cục bộ cho cả 3 form (`#lead` Tư vấn, `#trialdialog` Dùng thử, `#docdialog` Đọc tài liệu) khi chưa đấu nối backend ERP Phase 5.
  - Tạo 3 trang cảm ơn riêng biệt (`/cam-on/tu-van/`, `/cam-on/dung-thu/` + alias `/cam-on/`, `/cam-on/tai-lieu/`) hiển thị cá nhân hóa theo lựa chọn trong từng form và thiết kế theo bố cục 3 phần tham khảo IDEA StatiCa bằng đúng bảng màu `enjiBIM`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `vite.config.ts`: rewrite đủ `/cam-on/`, `/cam-on/dung-thu/`, `/cam-on/tu-van/`, `/cam-on/tai-lieu/` về `/thank-you.html` và thêm local test POST handler cho `/api/consultation`, `/api/trial`, `/api/support-doc` khi `api/*.js` chưa tồn tại.
  - `src/services/leadService.ts`: bổ sung `FormThanksType`, `FormThanksSession`, `saveFormThanksSession`, `readFormThanksSession`, `getThankYouUrl`.
  - `src/components/ContactSection.tsx`, `src/components/TrialModal.tsx`, `src/components/SupportDocModal.tsx`: lưu session theo loại form + option đã chọn và điều hướng sang URL cảm ơn tương ứng.
  - `src/content/thankYouCopy.ts`, `src/content/thankYouTrialCopy.ts`, `src/content/thankYouVariantsCopy.ts`: tách nội dung Zero-Hardcode cho 3 form và từng option (`Tư vấn bản quyền`, `Demo sản phẩm`, `Hỗ trợ kỹ thuật`, các `useCase` dùng thử và trạng thái đọc tài liệu).
  - `src/thank-you/ThankYouApp.tsx`, `src/thank-you/ThankYouHero.tsx`, `src/thank-you/ThankYouSteps.tsx`, `src/thank-you/ThankYouResources.tsx`, `src/thank-you/thank-you.css`: giao diện 3 dải (Hero nền xám nhạt + badge thông tin, Các bước tiếp theo với bullet hình bình hành cam & hướng dẫn dự phòng, Dải 3 thẻ tài nguyên dưới đường gạch nét đứt) kèm Security Gate.
  - `scripts/prerender.mjs`, `scripts/preflight-release.mjs`: prerender và preflight đủ 4 đường dẫn `/cam-on/**` với `noindex,nofollow`.
  - `docs/07-WORKLOG.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & 5-Viewport Visual Audit):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc --noEmit` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS gồm giới hạn `<= 450` dòng/file, `preflight` 0 BLOCKER).
  - E2E trên `http://127.0.0.1:4175/`: test điền & gửi thật cả 3 form -> điều hướng đúng `/cam-on/tu-van/`, `/cam-on/dung-thu/`, `/cam-on/tai-lieu/`, hiển thị đúng lựa chọn (`Demo sản phẩm`, `Thiết kế nội thất` + `Kiến trúc sư`, `Đang dùng thử`), mở `/reader.html` từ nút CTA chính trên `/cam-on/tai-lieu/`, kiểm tra Security Gate chặn khi xóa `sessionStorage` (`installerCount: 0`), `noindex,nofollow`, **0 lỗi console**.
  - Kiểm tra 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`): `scrollWidth <= innerWidth`, **0 lỗi tràn ngang**, kiểm ảnh desktop và mobile đạt.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` chạy tại `http://127.0.0.1:4175/` để người dùng test trực tiếp 3 form trước khi triển khai Phase 5 (`api/_proxy.js` & SQL ERP).

## [2026-12-16 10:28] – UX Parity: Đồng bộ click logo header `enjiBIM` trên cả 3 trang giống `enjiCAD`
- **Mục tiêu phiên:**
  - Khi bấm vào logo `enjiBIM` trên header ở `/`, `/reader.html`, và `/cam-on/` xử lý chuẩn giống `cic-ldp-enjicad`: về `/` sạch (không gắn `#top`), trong `?cms-preview=1` cuộn mượt lên đầu trang khi đang ở trang chủ và giữ `?cms-preview=1` khi quay về từ trang phụ.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/components/Navbar.tsx` & `src/App.tsx`: nhận `previewMode`, đặt `<a href="/">` + `window.scrollTo({ top: 0, behavior: 'smooth' })` khi ở preview mode.
  - `src/reader/ReaderApp.tsx` & `src/reader/reader.css`: bọc `<img>` logo thành `<a className="reader-brand-link" href={previewMode ? '/?cms-preview=1' : '/'}>`.
  - `src/thank-you/ThankYouApp.tsx`: dùng `homeHref = previewMode ? '/?cms-preview=1' : '/'` cho logo và nút quay về trang chủ.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS gồm rule `<= 450` dòng/file, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/?cms-preview=1`: bấm logo cuộn mượt về `y = 0`, giữ nguyên URL `/?cms-preview=1`; `/reader.html?cms-preview=1` và `/cam-on/?cms-preview=1` trỏ đúng `/?cms-preview=1`, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 10:20] – Content Update: Bỏ banner lưu ý bản trích ở đầu `/reader.html`
- **Mục tiêu phiên:**
  - Gỡ câu `"Bản trích hướng dẫn thao tác (trang gốc 1, 328–342). Tài liệu đầy đủ sẽ được kỹ thuật viên CIC cung cấp kèm gói cài đặt."` ở đầu trang đọc PDF.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json` (`READER_CONFIG.note: ""`), `src/reader/ReaderApp.tsx` (không render `.note` khi `cfg.note.trim()` rỗng), `src/content/published.json`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/reader.html?cms-preview=1`: `hasNoteBar: false`, `liveSubtitle: "16 trang · 1,7 MB"`, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 10:15] – Reader Architecture: Đọc động metadata, mục lục nhúng & kích thước từng trang từ PDF
- **Mục tiêu phiên:**
  - Loại bỏ các chuỗi/thông số fix cứng theo bản trích mẫu 16 trang để `/reader.html` tự đọc trực tiếp thông tin từ bất kỳ tệp PDF nào được nạp, chỉ kích hoạt hotspot/chương mẫu khi đúng bản trích.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/uiCopy.ts`: thay `'Tìm trong 16 trang của tài liệu.'` bằng `pagesUnit`, `searchInitialPrefix`, `searchInitialSuffix`, `tocEmptyNote`.
  - `src/reader/pdfEngine.ts`: bổ sung `formatBytesVi`, `extractPdfOutline` (đọc bookmark/outline nhúng sẵn trong PDF kèm `topicY`), `loadPdfWithMetadata`, `toggleWorkspaceFullscreen`, `attachPreviewSnapshotListener`; `renderPageAtScale` trả kích thước trang thực (`scale: 1`).
  - `src/reader/PdfPageSheet.tsx`, `src/reader/ReaderStage.tsx`, `src/reader/ReaderSidebar.tsx`, `src/reader/reader.css`, `src/reader/ReaderApp.tsx`: hỗ trợ khổ trang dọc/ngang hỗn hợp, hiển thị động tổng trang + dung lượng từ PDF, tự động lấy outline nhúng nếu thay tệp PDF khác và ẩn banner/hotspot/`Trang gốc` của bản mẫu.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS gồm rule `<= 450` dòng/file, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/reader.html?cms-preview=1`: tiêu đề con hiển thị động từ PDF (`16 trang · 1,7 MB`), ô tìm kiếm hiển thị động `Tìm trong 16 trang của tài liệu.`, tìm kiếm `"wall"` và cuộn liên tục mượt, **0 request `cdn.jsdelivr.net`**, **0 lỗi console**.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 09:58] – UX Fix: Sửa lỗi 2 gạch chân link & nâng cấp Reader `/reader.html` cuộn liên tục 16 trang
- **Mục tiêu phiên:**
  - Loại bỏ xung đột `text-decoration: underline` + `.enji-link-underline` gây 2 gạch chân khi hover link trên Landing Page.
  - Nâng cấp `/reader.html` từ kiểu render đơn lẻ từng trang sang cuộn dọc liên tục toàn bộ 16 trang (vừa cuộn đọc hết tài liệu, vừa giữ mục lục/tìm kiếm/zoom/hotspot).
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/styles/landing.css`: bỏ `text-decoration: underline` trên `.product-link:hover` và `.version-copy a:hover`, ép `text-decoration: none` + `display: inline-block; padding-bottom: 2px;` trên `.enji-link-underline`.
  - `src/reader/`: tạo `PdfPageSheet.tsx` (lazy-render từng trang qua `IntersectionObserver`), nâng cấp `pdfEngine.ts` (`computeReaderScale`, `renderPageAtScale`, `computePageScrollTop`, `findClosestVisiblePage`), `ReaderStage.tsx`, `ReaderApp.tsx` (cuộn liên tục 16 trang + đồng bộ số trang/mục lục theo vùng nhìn + neo trang khi zoom/resize), `ReaderToolbar.tsx` & `reader.css`.
  - `src/content/uiCopy.ts` (thêm `prevPageLabel` / `nextPageLabel`), `src/content/defaults.vi.json` (`pdfUrl` → `/docs/enjibim-manual.pdf` khớp file thực tế trong `public/docs/`), `src/content/published.json`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Audit 5 khung nhìn):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS gồm rule `<= 450` dòng/file, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: các link `.enji-link-underline` có `textDecorationLine: "none"` (chỉ còn 1 gạch cam trượt mượt). Tại `/reader.html?cms-preview=1`: dựng đủ 16 `.page-card`, cuộn trang 1 → 5 → 16 render canvas mượt và tự cập nhật `#page` / `#pageinfo` (`Trang 5 / 16 · Trang gốc 331 · 155%`, `Trang 16 / 16 · Trang gốc 342 · 155%`), **0 request tới `cdn.jsdelivr.net`**, **0 lỗi console**, **0 tràn ngang** trên đủ 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 09:42] – Asset Fix: Nâng nét logo `enjiCAD`, logo tâm sơ đồ SVG & sửa Favicon `enjiBIM`
- **Mục tiêu phiên:**
  - Khắc phục logo `enjiCAD` bị mờ (`200×60`), logo tâm sơ đồ `DataFlowDiagram` dùng ảnh raster nhỏ (`1,8 KB`) và sửa favicon bị gán nhầm `/enjiadc.ico` sang biểu tượng `enjiBIM`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `public/favicon-enjibim.svg`: tạo biểu tượng SVG vector tách từ `logo-icon` của `public/images/brand/logo-enjibim.svg`.
  - `public/images/brand/logo-enjicad.png`: thay thế từ `200×60` lên bản chính thức `650×194` (`93.776 B`).
  - `src/content/defaults.vi.json` (`BRAND.logoMark` → `/images/brand/logo-enjibim.svg`), `src/components/DataFlowDiagram.tsx` (căn `<image>` `156×52` cho logo vector SVG), `src/content/published.json`.
  - `index.html`, `reader.html`, `thank-you.html`: cập nhật `<link rel="icon" type="image/svg+xml" href="/favicon-enjibim.svg" />`.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: favicon `/favicon-enjibim.svg` HTTP `200` trên cả 3 trang (`/`, `/reader.html`, `/cam-on/`), `logo-enjicad.png` đạt `650×194`, logo tâm sơ đồ `#exchange` hiển thị SVG nét, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra; ghi chú minh bạch về độ phân giải ảnh chụp phần mềm gốc từ `enjibim-demo.vercel.app`.

## [2026-12-16 09:35] – UX Polish: Gỡ hiệu ứng hover/chọn trên FAQ và ẩn nút dùng thử nổi Desktop
- **Mục tiêu phiên:**
  - Trả các mục FAQ về kiểu phẳng gọn ban đầu (bỏ viền/đổ bóng/nâng thẻ khi hover hoặc mở) và bỏ nút nổi **"Dùng thử 30 ngày"** trên desktop theo góp ý người dùng.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/components/FaqSection.tsx`: gỡ lớp `.fx-lift` khỏi `.faq-item`.
  - `src/App.tsx`: gỡ `<button className="enji-fab-trial ...">`.
  - `src/styles/landing.css`: gỡ CSS `.faq-item` hover/open box-shadow/animation, `.enji-fab-trial` và `.fx-pulse`.
  - `src/content/uiCopy.ts`: gỡ khóa `floatingTrialLabel` không còn sử dụng.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: `.enji-fab-trial` không còn tồn tại (`false`), `.faq-item` có `boxShadow: "none"`, `hasFxLift: false`, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 09:30] – UX & Motion Upgrade: Đồng bộ hiệu ứng & tương tác theo chuẩn `cic-ldp-enjicad`
- **Mục tiêu phiên:**
  - Nâng cấp toàn bộ hệ thống chuyển động và vi tương tác của `enjiBIM` theo `cic-ldp-enjicad` nhưng giữ nguyên 100% thiết kế, bảng màu và giới hạn `<= 450` dòng/file, Zero-Hardcode qua `uiCopy.ts`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - Tạo mới: `src/components/MobileActionBar.tsx` (thanh thao tác nhanh cố định mobile: Tư vấn, Tài liệu, Dùng thử).
  - Nâng cấp: `src/lib/motion.ts` (`data-shown=""` scroll-reveal chống reset khi re-render), `src/content/uiCopy.ts`, `src/styles/landing.css` (ScrollProgress bar, `.fx-btn`, `.fx-shine`, `.fx-lift`, `.fx-icon`, `.fx-drop`, `.fx-pulse`, `.enji-link-underline`, hover zoom ảnh, desktop FAB, mobile bar, footer Back-to-Top, hỗ trợ đầy đủ `prefers-reduced-motion: reduce`).
  - Các component áp dụng hiệu ứng: `Navbar.tsx` (ScrollProgress + Scroll-Spy lọc bỏ `<dialog>`), `HeroSection.tsx`, `ExchangeSection.tsx`, `WorkflowStrip.tsx`, `OverviewSection.tsx`, `FeaturesGallerySection.tsx`, `GalleryCard.tsx` (thêm phím `ArrowLeft`/`ArrowRight`), `EcosystemSection.tsx`, `SupportSection.tsx`, `VersionsSection.tsx`, `FaqSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, `App.tsx`.
  - Tài liệu: `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Visual Audit 5 khung nhìn):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: ScrollProgress tăng theo vị trí cuộn, Scroll-Spy chuyển chính xác `#exchange → #overview → #features → #products → #support`, `data-shown` giữ nguyên khi mở/đóng modal, nút nổi desktop & thanh thao tác mobile hoạt động đúng theo breakpoint, **0 tràn ngang (`scrollWidth <= innerWidth`)** trên cả 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`), **0 lỗi console**.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 09:20] – Content Update: Bổ sung 4 ảnh mới vào gallery `FEATURES.cards`
- **Mục tiêu phiên:**
  - Lưu 4 ảnh người dùng cung cấp vào `public/images/enjibim/` và gắn vào đúng 3 nhóm gallery trong **Khả năng ứng dụng (`FEATURES.cards`)**.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `public/images/enjibim/`: thêm `arch-concept-3d.jpg`, `interior-dining-living.jpg`, `interior-wood-lounge.jpg`, `vis-workstation-3d.jpg`.
  - `src/content/defaults.vi.json`: bổ sung `arch-concept-3d.jpg` vào **Thiết kế kiến trúc** (`1/3`), `interior-dining-living.jpg` & `interior-wood-lounge.jpg` vào **Thiết kế nội thất** (`1/4`), và `vis-workstation-3d.jpg` vào **Trực quan hóa thiết kế** (`1/3`).
  - `src/content/published.json`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: cả 4 ảnh mới tải thành công ở độ phân giải gốc (`1024×764` và `1024×682`), `brokenImages: []`, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trước khi sang Phase 5.

## [2026-12-16 09:13] – Content Update: Lọc lại ảnh gallery `FEATURES.cards` theo góp ý người dùng
- **Mục tiêu phiên:**
  - Cập nhật lại danh sách ảnh minh họa trong mục **Khả năng ứng dụng (`FEATURES.cards`)** theo yêu cầu trực tiếp của người dùng (loại bỏ các ảnh thừa/trùng lặp).
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/content/defaults.vi.json`: bỏ ảnh số 2+3 ở **Thiết kế kiến trúc** (còn `3.png`, `6.png`), bỏ ảnh số 2 ở **Thiết kế nội thất** (còn `7.png`, `8.png`), bỏ ảnh số 1+3 ở **Trực quan hóa thiết kế** (còn `5.png`, `10.png`); giữ nguyên file ảnh tĩnh trong `public/images/enjibim/`.
  - `src/content/published.json` (tự động build lại từ `prepare-content.mjs`), `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Browser Check):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools tại `http://127.0.0.1:4175/`: cả 4 card gallery đều hiển thị `1 / 2` đúng danh sách ảnh mới, `brokenImages: []`, `0` lỗi console.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra và phản hồi trước khi sang Phase 5.

## [2026-12-16 08:35] – UI Polish: Tăng cỡ chữ & thu gọn `viewBox` (`700×700`) cho sơ đồ `DataFlowDiagram`
- **Mục tiêu phiên:**
  - Khắc phục phản hồi chữ bị nhỏ sau khi nới rộng sơ đồ lên `780×780`, tăng kích thước chữ hiển thị trên mọi thẻ mà vẫn giữ 0 chồng lấn và lề viền thẻ thoáng.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/components/DataFlowDiagram.tsx`: tinh gọn `viewBox="0 0 700 700"` (`rNode = 276`, `cardW = 122`, `cardH = 52`, `rCenter = 86`, `arrowPad = 8`, góc đối xứng `[0, 29.5, 54, 73, 90, ...]`), tăng cỡ chữ nhãn lên `13.5` / `12` / `10.2` (nhãn > 18 ký tự) và nhãn phụ lên `11.8` (`fontWeight="600"`).
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Visual Audit):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools Audit tại `http://127.0.0.1:4175/`: `0` cặp thẻ chồng lên nhau (`minGapPx = 11.8px`), `maxTextWidth = 109px` trong thẻ `122px`, `scrollWidth <= innerWidth` trên Desktop (`1440×900`) và Mobile (`375×812`).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng F5 kiểm tra trước khi sang Phase 5.

## [2026-12-15 17:04] – UI Polish: Cân chỉnh khoảng cách & chống díu thẻ sơ đồ `DataFlowDiagram` (`#exchange`)
- **Mục tiêu phiên:**
  - Xử lý tình trạng các thẻ định dạng ở đỉnh trên (`Green Building` – `Revit` – `SketchUp`) và đáy dưới (`PDF` – `Hình ảnh` – `Dữ liệu đám mây điểm`) bị díu sát/chồng nhẹ lên nhau và đầu mũi tên ngoài sát viền thẻ trên `DataFlowDiagram`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/components/DataFlowDiagram.tsx`: mở rộng `viewBox="0 0 780 780"`, tăng bán kính vòng thẻ (`rNode = 308`, `rDash = 224`, `rCenter = 96`, `rInner = 105`, kích thước thẻ `122×50`), áp dụng bộ góc đối xứng 4 cung phần tư cho 16 node (`SYMMETRIC_16_ANGLES_DEG`) và tính chính xác giao điểm tia tới viền thẻ (`arrowPad = 9px`) để đầu mũi tên luôn tách đều khỏi từng thẻ.
  - `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Visual Audit):**
  - `npm run build` & `npm run ci:gate`: PASS (`secret-scan` 0, `tsc` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - Chrome DevTools Audit tại `http://127.0.0.1:4175/`: `0` cặp thẻ chồng lên nhau (`minGap = 15.3px`, dải khe hở đối xứng `15.3px / 25.5px / 35.7px / 32.3px`), `scrollWidth <= innerWidth` trên Desktop (`1440×900`) và Mobile (`375×812`).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Giữ `vite preview` tại `http://127.0.0.1:4175/` để người dùng kiểm tra trực tiếp trước khi chuyển sang Phase 5.

## [2026-12-15 16:45] – Phase 4: Online PDF Reader (`/reader.html`), Trang Cảm Ơn (`/cam-on/`) & Visual Audit 5 khung nhìn
- **Mục tiêu phiên:**
  - Triển khai hoàn chỉnh trình đọc PDF online `/reader.html` self-host `pdfjs-dist` (khớp 1:1 với `docs/prototype/reader.raw.html`, loại bỏ CDN ngoài và script `fetch('/index.html')`) cùng trang cảm ơn dùng thử `/cam-on/` (`thank-you.html`) với cổng kiểm soát phiên, Zero-Hardcode qua `cms-runtime.ts`/`uiCopy.ts` (`<= 450` dòng/file), và kiểm thử đầy đủ qua Chrome DevTools MCP trên 5 khung nhìn.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `src/reader/`: `reader.css`, `pdfEngine.ts`, `ReaderGate.tsx`, `ReaderToolbar.tsx`, `TocHotspots.tsx`, `ReaderSidebar.tsx`, `ReaderStage.tsx`, `ReaderApp.tsx`, `main.tsx`.
  - `src/thank-you/`: `thank-you.css`, `ThankYouApp.tsx`, `main.tsx`.
  - Dùng chung: `src/content/uiCopy.ts` (bổ sung đầy đủ nhãn `ui.reader.*` không hardcode), `src/App.tsx` (hỗ trợ mở `#trialdialog` trực tiếp theo URL hash `/#trialdialog`).
  - Tài liệu: `docs/04-TASK-BOARD.md`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`ci:gate` & Visual Audit):**
  - `npm run build`: PASS (`dist/reader.html`, `dist/thank-you.html`, `dist/index.html`, prerender `/cam-on/index.html`; cô lập `pdfjs-dist` trong bundle `reader-*.js`).
  - `npm run ci:gate`: PASS (`secret-scan` 0, `tsc --noEmit` 0, `test:cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS gồm rule `<= 450` dòng/file, `preflight` 0 BLOCKER / 1 cảnh báo `downloadUrl` rỗng như dự kiến).
  - `/reader.html`: Trạng thái chưa đăng ký hiện `#gate` (`/#support`), `<meta name="robots" content="noindex,nofollow">`, 0 request PDF; luồng E2E `/?cms-preview=1` `#docdialog` mở khóa `sessionStorage.enjibim_manual_demo = "1"`; bản đọc tải `/pdfjs/pdf.worker.min.mjs` và `/docs/manual-demo.pdf` đúng 1 lần duy nhất sau tối ưu `sheetReadyRef`, 0 request tới `cdn.jsdelivr.net`, 0 lỗi console. Đã test 8 hotspot trang 1 (thông báo chương chưa trích + đóng; nhảy `"Learn BIM"` sang trang 2 / gốc 328), 12 mục lục (`Layers` → trang 11 / gốc 337), tìm kiếm toàn văn `"wall"` (`20 kết quả trên 10 trang`, `<mark>Wall</mark>`), zoom (`fit`/`1.25`/`+`/`-`), phím `ArrowRight`/`ArrowLeft`, fullscreen/immersive và drawer mobile. Đạt `scrollWidth <= innerWidth` trên đủ 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`).
  - `/cam-on/`: Truy cập trực tiếp khi `sessionStorage` trống hiện Gate (`/#trialdialog`), không lộ `downloadUrl` / bộ cài trong DOM, có `noindex,nofollow`; luồng E2E `/?cms-preview=1#trialdialog` ghi nhận `sessionStorage.enjibim_trial_thanks` (tên, mã tham chiếu) và điều hướng `/cam-on/` hiển thị thông báo chờ CSKH gửi bộ cài + nút đọc nhanh `/reader.html`, 0 lỗi console, `scrollWidth <= innerWidth` trên đủ 5 khung nhìn.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Tách phần render canvas và full-text search PDF sang `src/reader/pdfEngine.ts` và dùng `sheetReadyRef` trong `ReaderApp.tsx` để vừa đạt giới hạn `< 450` dòng vừa tránh nạp lại PDF 2 lần khi khởi tạo.
  - Bước tiếp theo (Phase 5): Triển khai API Proxy HMAC-SHA256 (`shared/server-request.js`, `api/_proxy.js`, `api/consultation.js`, `api/trial.js`, `api/support-doc.js`), tài liệu SQL migration ERP `docs/erp/` và bộ unit/integration tests `tests/`.

## [2026-12-15 16:12] – Phase 3: Xây dựng UI Landing Page (`/`) khớp 1:1 bản thuần & Visual Audit 5 khung nhìn
- **Mục tiêu phiên:**
  - Chuyển toàn bộ giao diện, tương tác và chuyển động từ `docs/prototype/index.raw.html` sang hệ thống React 19 + TypeScript + CSS 1:1 (`<= 450` dòng/file, Zero-Hardcode qua `cms-runtime.ts` và `uiCopy.ts`) và thực hiện kiểm duyệt trực quan trên 5 khung nhìn.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - Styles & Motion & Services: `src/styles/landing.css`, `src/index.css`, `src/lib/motion.ts`, `src/services/marketingTouch.ts`, `src/services/leadService.ts`.
  - 17 UI Components (`src/components/`): `Navbar.tsx`, `HeroSection.tsx`, `DataFlowDiagram.tsx`, `ExchangeSection.tsx`, `WorkflowStrip.tsx`, `OverviewSection.tsx`, `GalleryCard.tsx`, `FeaturesGallerySection.tsx`, `ImageLightbox.tsx`, `EcosystemSection.tsx`, `SupportSection.tsx`, `VersionsSection.tsx`, `ContactSection.tsx`, `FaqSection.tsx`, `Footer.tsx`, `TrialModal.tsx`, `SupportDocModal.tsx`.
  - Shell & Governance: `src/App.tsx`, `tests/governance.test.mjs`, `docs/04-TASK-BOARD.md`, `docs/07-WORKLOG.md`.
- **Kết quả kiểm chứng (`npm run ci:gate` & Visual Audit qua Chrome DevTools MCP):**
  - `npm run ci:gate`: **PASSED 100%** (secret-scan 0, `tsc` 0 lỗi, `verify-cms-build` 4/4 PASS, `governance.test.mjs` 7/7 PASS, `preflight` 0 BLOCKER).
  - **Visual Audit 5 khung nhìn (`1440×900`, `1024×768`, `768×1024`, `375×812`, `360×740`)**: 25/25 ảnh tải thành công (`brokenImgCount=0`), **0 lỗi cuộn ngang (`scrollWidth <= innerWidth`)**, 0 lỗi/cảnh báo console, kiểm tra thành công gallery controls, Lightbox, `#trialdialog`, `#docdialog`, preset `"Hỗ trợ kỹ thuật"`, mobile drawer và `prefers-reduced-motion: reduce`.
  - **Lỗi phát hiện & đã xử lý trong Visual Audit**: class `.button.outline` bị đè `outline-style: solid` từ utility `.outline` của Tailwind (đã đặt `outline: none;` + `:focus-visible`); loại bỏ thẻ `<span className="contents">` thừa trong `EcosystemSection.tsx` thay bằng `<Fragment>`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Chuyển sang **Phase 4**: xây dựng Online PDF Reader (`/reader.html` dùng `pdfjs-dist` local) và Trang Cảm ơn Tải bộ cài (`/cam-on/`).

## [2026-12-15 15:43] – Phase 2: CMS Content Contract (`enjibim-v1`), `defaults.vi.json` & Prerender Pipeline
- **Mục tiêu phiên:**
  - Triển khai trọn vẹn **Phase 2**: hợp đồng kiểm duyệt CMS `enjibim-v1`, trích xuất 100% nội dung thiết kế thuần sang `defaults.vi.json` + `uiCopy.ts` + `cms-runtime.ts`, dựng pipeline `prepare-content`, `prerender` (SSR + inline CSS + 3 schema JSON-LD + `/cam-on/index.html`), `verify-cms-build` và `preflight-release`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - Hợp đồng & Nội dung: `shared/content-contract.js`, `shared/content-contract.d.ts`, `src/content/defaults.vi.json`, `src/content/published.json`, `src/content/uiCopy.ts`, `src/content/cms-runtime.ts`.
  - Cập nhật đọc CMS trên 3 shells: `src/App.tsx`, `src/reader/ReaderApp.tsx`, `src/thank-you/ThankYouApp.tsx`.
  - Scripts & Package: `scripts/prepare-content.mjs`, `scripts/prerender.mjs`, `scripts/verify-cms-build.mjs`, `scripts/preflight-release.mjs`, `package.json`.
  - Nhật ký: `docs/04-TASK-BOARD.md`, `docs/07-WORKLOG.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`.
- **Kết quả kiểm chứng (`npm run build` & `npm run ci:gate`):**
  - `node scripts/secret-scan.mjs`: PASSED (0 secrets).
  - `tsc --noEmit`: PASSED (0 errors).
  - `npm run test:cms-build`: **4/4 PASS** (chặn draft, chặn giá nội bộ, chặn HTTP downloadUrl, build approved snapshot + JSON-LD + noindex + SHA-256).
  - `npm run test:runtime`: **7/7 PASS** (`governance.test.mjs`).
  - `npm run preflight`: **0 BLOCKER**, 1 WARN dự kiến (`TRIAL_THANKS.installers[0].downloadUrl` đang để trống chờ bộ cài thật).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Chuyển sang **Phase 3**: xây dựng toàn bộ UI Landing Page (`src/components/**`, `src/lib/motion.ts`, `src/services/marketingTouch.ts`, `src/services/leadService.ts`) khớp 1:1 `docs/prototype/index.raw.html` và thực hiện Visual Audit 5 khung nhìn.

## [2026-12-15 15:27] – Phase 1: Khởi tạo Base Vite 6 MPA (3 entries), Design Tokens `enjiBIM` & Cổng Governance Gate
- **Mục tiêu phiên:**
  - Triển khai trọn vẹn **Phase 1**: sao lưu nguyên trạng 2 file thiết kế thuần, khởi tạo dự án `React 19 + TypeScript 5.7 + Vite 6 MPA + Tailwind 3 + pdfjs-dist 4.10.38`, và thiết lập `secret-scan` + `governance.test.mjs` theo `AGENTS.md`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - Sao lưu bản thuần: `docs/prototype/index.raw.html` (151.464 B), `docs/prototype/reader.raw.html` (21.752 B).
  - Cấu hình & entry points: `package.json`, `package-lock.json`, `tsconfig.json`, `postcss.config.js`, `tailwind.config.js`, `.gitignore`, `vite.config.ts`, `index.html`, `reader.html`, `thank-you.html`.
  - Shell `src/`: `src/vite-env.d.ts`, `src/index.css`, `src/content/uiCopy.ts`, `src/App.tsx`, `src/main.tsx`, `src/reader/{ReaderApp.tsx,main.tsx}`, `src/thank-you/{ThankYouApp.tsx,main.tsx}`.
  - Scripts & Tests: `scripts/copy-pdfjs.mjs`, `scripts/secret-scan.mjs`, `tests/governance.test.mjs`.
  - Cập nhật nhật ký: `docs/04-TASK-BOARD.md`, `docs/07-WORKLOG.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`.
- **Kết quả kiểm chứng (`npm run ci:gate`):**
  - `npm install`: 0 vulnerabilities, tự động copy `pdf.worker.min.mjs`, `cmaps/`, `standard_fonts/` vào `public/pdfjs/`.
  - `node scripts/secret-scan.mjs`: PASSED (0 secrets/forbidden files).
  - `tsc --noEmit`: PASSED (0 errors).
  - `node --test tests/*.test.mjs`: **7/7 PASS** (`governance.test.mjs`).
  - `vite build`: PASSED (`dist/index.html`, `dist/reader.html`, `dist/thank-you.html`, `dist/pdfjs/`, `dist/docs/`, `dist/images/`).
- **Quyết định phát sinh / Việc tiếp theo:**
  - Chuyển sang **Phase 2**: xây dựng `shared/content-contract.js` (`enjibim-v1`), `src/content/defaults.vi.json` + `cms-runtime.ts`, `scripts/prepare-content.mjs`, `scripts/prerender.mjs`, `scripts/verify-cms-build.mjs`, `scripts/preflight-release.mjs`.

## [2026-12-15 15:25] – Phase 0+: Chốt Domain/i18n/Trial Flow & Nâng cấp Governance Docs theo chuẩn `ALTUS_Website`
- **Mục tiêu phiên:**
  - Cập nhật các quyết định kiến trúc mới từ chủ dự án (`enjibim.vn`, kiến trúc i18n sẵn sàng mở rộng, luồng Dùng thử → gửi lead ERP → trang cảm ơn `/cam-on/` tải file, port Viettel cấu hình sau qua `PORT`).
  - Áp dụng hệ thống kỷ luật tài liệu, governance và kiểm soát chất lượng từ `D:\Workspace\ALTUS_Website\docs` đồng bộ với kiến trúc `cic-ldp-enjicad`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - Tạo mới: `AGENTS.md`, `docs/04-TASK-BOARD.md`, `docs/05-ADRS.md`, `docs/06-SITEMAP-AND-UI-MATRIX.md`, `docs/07-WORKLOG.md`, `docs/08-SECURITY-AND-SEO-ROADMAP.md`, `docs/09-PRODUCTION-UPDATE-LOG.md`.
  - Cập nhật: `docs/README.md`, `docs/01-TECH-STACK-AND-ARCHITECTURE.md`, `docs/02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md`, `docs/03-IMPLEMENTATION-PLAN.md`.
  - Bảo toàn nguyên trạng `index.html` (151.464 B) và `reader.html` (21.752 B).
- **Kết quả kiểm chứng:**
  - Xác nhận đủ bộ `AGENTS.md` + `docs/README.md` + `docs/01..09`, không còn port cố định `3023`/`3025`, mọi đường dẫn liên kết nội bộ hợp lệ.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Sẵn sàng bắt đầu **Phase 1** (khởi tạo `Vite 6 MPA` + `React 19` + `Tailwind 3` + `governance.test.mjs` + `secret-scan.mjs`).

## [2026-12-15 15:02] – Phase 0: Tải và kiểm chứng 17 tệp Assets vào `public/`
- **Mục tiêu phiên:**
  - Thu thập toàn bộ ảnh screenshot, icon và tài liệu PDF còn thiếu từ `https://enjibim-demo.vercel.app/` cùng ảnh Pexels và logo tách từ `index.html`.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `public/images/enjibim/1.png` … `10.png` (10 ảnh phần mềm).
  - `public/docs/manual-demo.pdf` (1.730.599 B), `public/enjiadc.ico` (172.391 B).
  - `public/images/hero-architecture.jpg`, `public/images/contact-architecture.jpg`.
  - `public/images/brand/logo-enjibim.svg`, `logo-enjibim-mark.webp`, `logo-enjicad.png`.
  - Cập nhật trạng thái trong `docs/README.md`, `docs/02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md`, `docs/03-IMPLEMENTATION-PLAN.md`.
- **Kết quả kiểm chứng:**
  - Kiểm tra magic bytes & dung lượng đạt **17/17 PASS**; `index.html` và `reader.html` giữ nguyên không đổi.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Còn bổ sung ảnh OG share `public/enjibim-share.png` (1200×630) trước Go-Live.

## [2026-12-15 14:58] – Phase 0: Khảo sát thiết kế thuần & Phân tích kiến trúc `cic-ldp-enjicad`
- **Mục tiêu phiên:**
  - Đọc trọn vẹn `index.html` và `reader.html` thuần trong `D:\Workspace\enjiBIM`, đối chiếu repo tham chiếu `https://github.com/appdev-cmd/cic-ldp-enjicad` và lập bộ tài liệu kế hoạch kỹ thuật.
- **Các tệp tạo mới / chỉnh sửa chính:**
  - `docs/README.md`, `docs/01-TECH-STACK-AND-ARCHITECTURE.md`, `docs/02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md`, `docs/03-IMPLEMENTATION-PLAN.md`.
- **Kết quả kiểm chứng:**
  - Đối chiếu xong toàn bộ 10 section + 3 dialog, các tính năng `pdfjs-dist` trong `reader.html`, và pipeline build/prerender/deploy của `cic-ldp-enjicad`.
- **Quyết định phát sinh / Việc tiếp theo:**
  - Tải bộ tài nguyên thiếu và chốt domain/luồng dùng thử với chủ dự án.
