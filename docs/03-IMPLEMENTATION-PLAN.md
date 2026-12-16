# Kế hoạch triển khai chi tiết (Implementation Plan) — enjiBIM

Kế hoạch này chia lộ trình xây dựng **cic-ldp-enjibim** từ hai file thiết kế thuần ([`index.html`](../index.html), [`reader.html`](../reader.html)) theo kiến trúc của [`cic-ldp-enjicad`](https://github.com/appdev-cmd/cic-ldp-enjicad) thành **7 giai đoạn (Phase 0 → Phase 6)**, kèm checklist bàn giao, lệnh xác minh và danh sách điểm cần chốt trước khi code.

---

## Tổng quan lộ trình & Cấu trúc thư mục đích

```text
enjiBIM/
├── index.html                        # Entry Vite (Landing chính)
├── reader.html                       # Entry Vite (Trình đọc tài liệu PDF)
├── thank-you.html                    # Entry Vite (Trang cảm ơn /cam-on/ tải bộ cài)
├── package.json                      # React 19, Vite 6, Tailwind 3, TS 5.7, pdfjs-dist
├── vite.config.ts                    # MPA build (3 entries) + landingApi middleware + copy pdfjs assets
├── tailwind.config.js / postcss.config.js / tsconfig.json
├── public/
│   ├── enjiadc.ico
│   ├── enjibim-share.png             # OG/Twitter share image (1200x630)
│   ├── docs/manual-demo.pdf          # Tài liệu PDF hướng dẫn (self-host)
│   ├── pdfjs/                        # worker, cmaps, standard_fonts (copy từ pdfjs-dist)
│   └── images/
│       ├── brand/                    # logo-enjibim.svg, logo-enjibim-mark.webp, logo-enjicad.png
│       ├── hero-architecture.jpg     # Tải local từ Pexels 5845506
│       ├── contact-architecture.jpg  # Tải local từ Pexels 28286847
│       └── enjibim/                  # 1.png .. 10.png (screenshot phần mềm)
├── shared/
│   ├── content-contract.js           # Validate schema enjibim-v1 + assertNoConfidentialPricing
│   ├── content-contract.d.ts
│   └── server-request.js             # requestOrigin(), clientIp()
├── api/
│   ├── _proxy.js                     # forwardSignedToErp() HMAC-SHA256 + LEAD_ACCEPTING gate
│   ├── consultation.js               # POST /api/consultation -> enjibim-consultation
│   ├── trial.js                      # POST /api/trial -> enjibim-trial
│   └── support-doc.js                # POST /api/support-doc -> enjibim-support
├── src/
│   ├── App.tsx / main.tsx / index.css
│   ├── components/                   # 16 components ánh xạ từ index.html
│   ├── reader/                       # ReaderApp.tsx, main.tsx, reader.css, components/
│   ├── thank-you/                    # ThankYouApp.tsx, main.tsx (trang /cam-on/ tải bộ cài)
│   ├── content/                      # defaults.vi.json (sẵn sàng thêm en/cn), published.json, cms-runtime.ts
│   ├── lib/                          # motion.ts
│   └── services/                     # leadService.ts, marketingTouch.ts
├── scripts/
│   ├── secret-scan.mjs               # Quét lộ secret / file .env trước commit
│   ├── prepare-content.mjs           # Nạp & validate snapshot ERP/file/bundled
│   ├── prerender.mjs                 # SSR HTML + inline CSS + SEO + release.json
│   ├── verify-cms-build.mjs          # Test chặn draft/giá nội bộ & build pipeline
│   ├── preflight-release.mjs         # Cổng kiểm nội dung & asset trước khi phát hành
│   └── smoke-release.mjs             # Smoke test loopback & production
├── deploy/viettel/                   # server.mjs, release-worker.mjs, apache/, systemd/, env/, scripts .sh
├── tests/                            # governance.test.mjs, helpers.mjs, proxy.test.mjs, server.test.mjs, release-worker.test.mjs
├── AGENTS.md                         # Hiến pháp AI & quy tắc bắt buộc ở mọi phiên làm việc
└── docs/
    ├── prototype/                    # Lưu trữ bản thiết kế HTML thuần gốc để đối chiếu
    └── erp/                          # Migration SQL mẫu cho đội CIC ERP
```

---

## Phase 0: Chốt đầu vào & Chuẩn hóa tài nguyên (Trước khi viết code)

### Việc cần làm
1. `[ ]` **Lưu trữ nguyên trạng thiết kế gốc**: Khi bắt đầu Phase 1, sao chép `index.html` và `reader.html` thuần vào `docs/prototype/index.raw.html` và `docs/prototype/reader.raw.html` để đối chiếu trực quan trong suốt quá trình chuyển đổi sang React.
2. `[x]` **Tải các file từ `https://enjibim-demo.vercel.app/` vào `public/`**:
   - `[x]` 10 ảnh giao diện phần mềm `1.png` → `10.png` (`public/images/enjibim/`).
   - `[x]` File tài liệu PDF `manual-demo.pdf` (16 trang, 1,73 MB → `public/docs/manual-demo.pdf`).
   - `[x]` Icon `enjiadc.ico` (`public/enjiadc.ico`).
   - `[ ]` Tạo ảnh share OpenGraph `public/enjibim-share.png` (1200×630px).
3. `[x]` **Giải mã & Localize asset nhúng sẵn / hotlink**:
   - `[x]` Trích `data:image/svg+xml;base64,...` từ `index.html` → `public/images/brand/logo-enjibim.svg`.
   - `[x]` Trích `data:image/webp;base64,...` từ SVG Flow Diagram → `public/images/brand/logo-enjibim-mark.webp`.
   - `[x]` Tải local 2 ảnh Pexels (`hero-architecture.jpg`, `contact-architecture.jpg`) và sao chép `logo-enjicad.png` từ `cic-ldp-enjicad`.
4. `[ ]` **Chốt quyết định thiết kế & vận hành** (xem Bảng câu hỏi cuối tài liệu).

### Tiêu chí hoàn thành Phase 0
- Đã có đủ 17 tệp asset trong `public/`; chỉ cần bổ sung `enjibim-share.png` (1200×630) và chốt bảng quyết định trước khi sang Phase 1.

---

## Phase 1: Khởi tạo dự án & Hạ tầng Build (Scaffolding)

### Việc cần làm
1. Tạo `package.json` (ESM `"type": "module"`) với bộ dependencies chuẩn:
   - `dependencies`: `react@^19.2.4`, `react-dom@^19.2.4`, `lucide-react@^0.577.0`, `pdfjs-dist@^4.10.38`
   - `devDependencies`: `@types/node@^22.13.0`, `@types/react@^19.2.3`, `@types/react-dom@^19.2.3`, `@vitejs/plugin-react@^4.3.4`, `autoprefixer@^10.4.20`, `esbuild@0.25.12`, `postcss@^8.4.49`, `tailwindcss@^3.4.17`, `typescript@~5.7.2`, `vite@^6.0.7`
2. Tạo `tsconfig.json`, `postcss.config.js`, `tailwind.config.js` (cấu hình palette `brand` quanh `#f75e1c` / `#fd9511`, `ink: '#32373b'`, `muted: '#637078'`, `surface: '#f7f8fa'`).
3. Tạo `vite.config.ts`:
   - Cấu hình Multi-Page App 3 entries (`index.html`, `reader.html`, `thank-you.html`).
   - Gắn plugin `landingApi` mount các route `/api/consultation`, `/api/trial`, `/api/support-doc` và rewrite `/cam-on` → `/thank-you.html` trong dev/preview.
   - Bổ sung plugin/step copy `node_modules/pdfjs-dist/build/pdf.worker.min.mjs`, `cmaps/`, `standard_fonts/` vào `public/pdfjs/` hoặc `dist/pdfjs/`.
4. Thiết lập `.gitignore` (bỏ qua `node_modules`, `dist`, `.cms-release.json`, `.env*`, `.tmp-cms-test`).
5. Tạo `scripts/secret-scan.mjs` và `tests/governance.test.mjs` (thực thi giới hạn `<= 450` dòng/file trong `src/**`, anti-cramming, cấm `alert`/`confirm`, cấm CDN ngoài & hardcode theo `AGENTS.md`).

### Kiểm thử Phase 1
- `npx tsc --noEmit`, `npx vite build`, `node scripts/secret-scan.mjs` và `node --test tests/governance.test.mjs` chạy sạch.

---

## Phase 2: CMS Content Contract, Defaults & Prerender Pipeline

### Việc cần làm
1. Viết `shared/content-contract.js` và `shared/content-contract.d.ts`:
   - `SUPPORTED_TEMPLATES = new Set(['enjibim-v1'])` (tách biệt với `enjicad-v1`).
   - Kiểm tra cấu trúc đệ quy dựa trên `defaults.vi.json`, chống trùng `id` trong các mảng động, kiểm tra `assertNoConfidentialPricing`, kiểm tra URL an toàn (`^(\/(?!\/)|https:\/\/|#|mailto:|tel:)`).
2. Chuyển toàn bộ text tiếng Việt hiện có trong `index.html`, cấu hình TOC/chapters của `reader.html` và cấu hình trang cảm ơn `TRIAL_THANKS` vào `src/content/defaults.vi.json`. Thiết kế khóa nội dung theo cấu trúc i18n sẵn sàng mở rộng (`locales: { vi }`, `uiCopy.ts`) để sau chỉ cần bổ sung `defaults.en.json` / `defaults.cn.json`.
3. Viết `src/content/cms-runtime.ts` (xử lý `detectLocaleFromPath`, `getLocaleContent`, hỗ trợ `window.__CIC_PREVIEW_CONTENT`).
4. Viết `scripts/prepare-content.mjs` và `scripts/prerender.mjs`:
   - Mặc định `SITE_PUBLIC_ORIGIN = 'https://enjibim.vn'`. Render tĩnh `dist/index.html` (sẵn sàng mở rộng `/en/`, `/cn/` qua `ENABLED_LOCALES`) bằng `esbuild` + `renderToString`.
   - Inline CSS chính của landing (`<style data-inline-main-css>`), sinh `SEO`, JSON-LD `SoftwareApplication`, `robots.txt`, `sitemap.xml` (chỉ index trang chính, loại trừ `/reader.html` và `/cam-on/`), `dist/cms-release.json` và `dist/release.json` (`indexSha256`).
5. Viết `scripts/verify-cms-build.mjs` và `scripts/preflight-release.mjs`:
   - Xác minh từ chối `draft`, từ chối bảng giá niêm yết, từ chối link Google Form/LadiPage/text *"Form minh họa"* / *"Prototype thiết kế"*, và kiểm tra tồn tại vật lý các file `/images/enjibim/1..10.png` và PDF.

### Kiểm thử Phase 2
- `npm run test:cms-build` đạt toàn bộ test case (chặn draft, chặn giá nội bộ, sinh HTML prerender hợp lệ).

---

## Phase 3: Xây dựng UI Landing Page (React + Tailwind)

### Việc cần làm
1. **Core shell**: `src/main.tsx`, `src/App.tsx` (tích hợp `previewMode` `?cms-preview=1`, scroll reveal `startScrollReveal()`, nhúng widget BS3 `data-site="cic-ldp-enjibim"`), `src/index.css` (giữ các rule chuyên biệt cho hero shade, data flow keyframes, gallery flip, reduced-motion).
2. **Các Section Component** (đối chiếu 1:1 với [Kiểm kê thiết kế](./02-DESIGN-AUDIT-AND-COMPONENT-MAPPING.md)):
   - Nhóm trên: `Navbar.tsx`, `HeroSection.tsx`, `ExchangeSection.tsx`, `DataFlowDiagram.tsx`, `WorkflowStrip.tsx`.
   - Nhóm giữa: `OverviewSection.tsx`, `FeaturesGallerySection.tsx`, `EcosystemSection.tsx`.
   - Nhóm dưới: `SupportSection.tsx`, `VersionsSection.tsx`, `ContactSection.tsx`, `FaqSection.tsx`, `Footer.tsx`.
   - Modals & Mobile: `TrialModal.tsx`, `SupportDocModal.tsx`, `ImageLightbox.tsx`, `MobileActionBar.tsx` (bổ sung thanh CTA cố định dưới đáy trên mobile nếu phù hợp giống `enjiCAD`).
3. **Services**:
   - `src/lib/motion.ts` (`fx-on` + `IntersectionObserver` + `MutationObserver`).
   - `src/services/marketingTouch.ts` (lưu `cic_enjibim_touch` trong `sessionStorage` gồm UTM `first` và `last`).
   - `src/services/leadService.ts` (tạo `submissionId` UUID v4, gửi `POST /api/consultation`, `/api/trial`, `/api/support-doc`; xử lý nhánh `previewMode` chạy mô phỏng không gửi ERP).

### Kiểm thử Phase 3 (Mandatory Visual Audit)
- Chạy `npm run dev` kiểm tra trực quan 1:1 với bản thuần ở **5 khung nhìn**: `1440×900`, `1024×768` (menu không tràn), `768×1024`, `375×812`, `360×740` — bắt buộc **0 lỗi cuộn ngang (`scrollWidth <= innerWidth`)**.
- Kiểm tra `prefers-reduced-motion: reduce`, điều hướng bàn phím (`Tab`, `Enter`, `Escape`, `ArrowLeft`/`ArrowRight` trong Lightbox) và chạy `npm run ci:gate`.

---

## Phase 4: Xây dựng Online PDF Reader (`reader.html`) & Trang Cảm ơn Tải bộ cài (`thank-you.html`)

### Việc cần làm
1. Cập nhật `reader.html` ở root làm entry point Vite sạch (`noindex,nofollow`, preload icon `/enjiadc.ico`, mount `#reader-root`, trỏ `/src/reader/main.tsx`).
2. Xây dựng `src/reader/ReaderApp.tsx` và các component con:
   - `ReaderGate`: kiểm tra `sessionStorage` (`enjibim_manual_access` hoặc `enjibim_manual_demo`); nếu chưa đăng ký, hiển thị card điều hướng về `/#support`.
   - `ReaderToolbar`: toggle sidebar, tìm kiếm, điều hướng trang (`prev`/`next`/input), zoom (`fit`, `page`, `50%..300%`, `-`/`+`), fullscreen API + fallback CSS `.immersive`.
   - `ReaderSidebar`: tab Mục lục (`12` mục + cuộn đúng tọa độ `topicY`, hiển thị `originalPage`, liệt kê `8` chương gốc) & tab Tìm kiếm full-text có cache `Map` và highlight `<mark>`.
   - `ReaderStage`: nạp `pdfjs-dist` local (`/pdfjs/pdf.worker.min.mjs`, `/pdfjs/cmaps/`, `/pdfjs/standard_fonts/`), hủy `RenderTask` khi đổi trang nhanh, tính `dpr` an toàn tối đa 16M pixels, lớp `TocHotspots` trên trang 1 kèm thông báo `.toc-notice`.
3. Xóa bỏ hoàn toàn đoạn script `fetch('/index.html')` để lấy logo ở bản thuần; dùng thẳng asset tĩnh `/images/brand/logo-enjibim.svg`.
4. Tạo `thank-you.html` và `src/thank-you/` (`ThankYouApp.tsx`, `main.tsx`) phục vụ tại `/cam-on/`:
   - Đặt `<meta name="robots" content="noindex,nofollow">`.
   - Kiểm tra `sessionStorage.enjibim_trial_thanks` (hoặc `?cms-preview=1`); nếu truy cập trực tiếp chưa gửi form thì ẩn link tải và mời quay về `/#trialdialog`.
   - Khi có phiên hợp lệ: hiển thị lời cảm ơn, nút tải file từ `TRIAL_THANKS.installers` (hoặc thông báo chờ CSKH gửi file nếu `downloadUrl` đang trống), cấp sẵn quyền mở nhanh `/reader.html`, và bắn hook conversion event (`enjibim_trial_thankyou_view`).

### Kiểm thử Phase 4
- Kiểm tra `/reader.html` ở cả 2 trạng thái: truy cập trực tiếp (hiện Gate) và mở sau `#docdialog` (render trang 1..16, tìm kiếm, hotspot trang 1, fullscreen, mobile `375px`).
- Kiểm tra `/cam-on/` ở cả 2 trạng thái: truy cập trực tiếp (không lộ link tải) và điều hướng sau khi gửi `TrialModal` (`POST /api/trial` trả `200`).

---

## Phase 5: Lớp API Proxy, Tích hợp CIC ERP & Kiểm thử tự động

### Việc cần làm
1. Triển khai `shared/server-request.js` và `api/_proxy.js` (dùng `ENJIBIM_LEAD_SECRET`, `siteKey: 'cic-ldp-enjibim'`).
2. Triển khai 3 endpoint API:
   - `api/consultation.js` (`formKey: 'enjibim-consultation'`)
   - `api/trial.js` (`formKey: 'enjibim-trial'`) — trả kết quả xác nhận để client chuyển hướng sang `/cam-on/` tải bộ cài. *(Nếu giai đoạn sau muốn thêm lớp OTP/signed-download, bổ sung `api/download-otp.js`, `api/download-verify.js`, `api/download-file.js` theo mẫu `cic-ldp-enjicad`.)*
   - `api/support-doc.js` (`formKey: 'enjibim-support'`)
3. Chuẩn bị 2 file SQL mẫu trong `docs/erp/` để bàn giao cho đội ERP:
   - `docs/erp/01_enjibim_asset_and_forms.sql`: đăng ký `mkt_digital_assets` (`site_key = 'cic-ldp-enjibim'`) và 3 form `enjibim-consultation`, `enjibim-trial`, `enjibim-support` trong `mkt_forms`.
   - `docs/erp/02_enjibim_release_targets.sql`: tạo `mkt_site_pages` (`template_key = 'enjibim-v1'`) và 2 dòng `mkt_site_targets` (`viettel-staging` → `https://staging.enjibim.vn`, `viettel-production` → `https://enjibim.vn`, `enabled = false`).
4. Viết bộ test `tests/` dùng `node --test` (kèm mock ERP server kiểm tra chữ ký HMAC giống `cic-ldp-enjicad/tests/`):
   - `tests/proxy.test.mjs`: xác thực HMAC, băm IP, từ chối staging / `LEAD_ACCEPTING !== '1'` (503), kiểm tra payload từng form.
   - `tests/server.test.mjs`: `/healthz`, `/readyz`, 421 sai Host, chặn `.env`/`..`, phục vụ `/reader.html`, `/cam-on/` (kèm `X-Robots-Tag: noindex`) và PDF, `withdrawn`.
   - `tests/release-worker.test.mjs`: claim job, build thành công, giữ bản cũ khi build lỗi, xử lý `withdraw`.

### Lệnh kiểm thử cổng chất lượng Phase 5 (`npm run ci:gate`)
```bash
npm run security:secrets
npx tsc --noEmit
npm run build
npm run test:cms-build
npm run test:runtime
npm run preflight
```
*(Gom thành lệnh duy nhất `npm run ci:gate`; đồng thời cập nhật `docs/07-WORKLOG.md` và `docs/09-PRODUCTION-UPDATE-LOG.md` theo `AGENTS.md`.)*

---

## Phase 6: Đóng gói triển khai Viettel Cloud, Runbook & Go-Live

### Việc cần làm
1. Sao chép và điều chỉnh bộ `deploy/viettel/` từ `cic-ldp-enjicad`:
   - `server.mjs`: xử lý rewrite `/cam-on` / `/cam-on/` → `thank-you.html` và header `X-Robots-Tag: noindex, nofollow` cho `/reader.html`, `/cam-on/`, `/docs/*.pdf`.
   - `release-worker.mjs`: trỏ thư mục nguồn `/opt/cic-enjibim-source`, release root `/var/lib/cic-enjibim-<env>/releases`.
   - `systemd/`: `cic-enjibim-web@.service`, `cic-enjibim-release@.service`, `cic-enjibim-release@.timer`.
   - `apache/`: `enjibim-primary-http.conf.example`, `enjibim-primary.conf.example` (`enjibim.vn` & `www.enjibim.vn` → 301 `https://enjibim.vn`), `enjibim-staging.conf.example` (`staging.enjibim.vn`), `enjibim-holding.conf.example`.
   - `env/`: `enjibim-web.env.example` (`PORT=__CAU_HINH_SAU__` — kiểm tra port trống trên VM bằng `ss -tulpn` trước khi triển khai, tách biệt với `enjiCAD`), `enjibim-worker.env.example`.
   - Scripts vận hành: `provision-enjibim.sh`, `activate-enjibim.sh`, `enable-https-enjibim.sh`.
2. Viết `scripts/smoke-release.mjs`: kiểm tra `/`, `/reader.html`, `/cam-on/` (có `noindex`), không bao giờ POST tạo lead thật khi `/healthz` báo `leadsEnabled: true`.
3. Thực hiện quy trình Go-Live theo trình tự cổng kiểm soát:
   - **Cổng A (ERP)**: Áp SQL forms & targets, đồng bộ `ENJIBIM_LEAD_SECRET` (>= 32 ký tự) vào `.env.production` của ERP, publish snapshot qua quy trình duyệt CMS, chạy `preflight --production`.
   - **Cổng B (Staging VM)**: Provision, điền `PORT` staging, chạy `cic-enjibim-web@staging`, claim job staging, chạy `smoke https://staging.enjibim.vn --expect staging --connect 127.0.0.1:<STAGING_PORT>`.
   - **Cổng C (Production VM)**: Điền `PORT` production, bật `cic-enjibim-web@production` (`LEAD_ACCEPTING=0`), claim job production, smoke loopback trên `<PROD_PORT>`, hạ TTL DNS `enjibim.vn` xuống 300 trước giờ cắt tối thiểu 1 giờ.
   - **Cắt DNS & Mở cổng**: Trỏ A record `enjibim.vn` về IP VM Viettel → chạy `certbot` → bật vhost SSL → smoke công khai `https://enjibim.vn` → đặt `LEAD_ACCEPTING=1` → theo dõi lead thật đầu tiên của cả 3 luồng (`enjibim-consultation`, `enjibim-trial`, `enjibim-support`) trong bảng `mkt_site_submissions` / `mkt_lead_signals` trên ERP.

---

## Trạng thái các quyết định thiết kế & vận hành

| # | Hạng mục | Trạng thái / Quyết định | Ghi chú triển khai |
|---|---|---|---|
| 1 | **Tên miền chính thức & staging** | **Đã chốt**: `https://enjibim.vn` (staging: `https://staging.enjibim.vn`) | `www.enjibim.vn` redirect 301 → `https://enjibim.vn`; dùng cho `canonical`, `sitemap.xml`, `certbot` |
| 2 | **Phạm vi ngôn ngữ** | **Đã chốt**: Khởi đầu `vi`, **kiến trúc sẵn sàng mở rộng** | Dùng `locales` object + `cms-runtime.ts` + `uiCopy.ts` để thêm `en`/`cn` không phải sửa logic |
| 3 | **Luồng "Dùng thử 30 ngày"** | **Đã chốt**: Gửi lead ERP (`POST /api/trial`) → trang cảm ơn `/cam-on/` tải file | Không lộ link khi vào thẳng `/cam-on/`; có fallback chờ CSKH nếu chưa có file; sẵn sàng gắn thêm OTP nếu cần |
| 4 | **Port loopback trên VM Viettel** | **Cấu hình sau** khi triển khai server | Đọc hoàn toàn từ biến `PORT` trong `/etc/cic-enjibim-<env>.env` và Apache `ProxyPass` |
| 5 | **Asset ảnh, PDF & icon** | **Đã tải đủ 17 tệp vào `public/`** từ `enjibim-demo.vercel.app` | Chỉ cần tạo thêm ảnh share OG `public/enjibim-share.png` (1200×630) |
| 6 | **Link/File bộ cài enjiBIM thật** | **Cần bổ sung trước Go-Live** | Điền `TRIAL_THANKS.installers[]` (`downloadUrl` HTTPS, `fileName`, `fileSize`) trong CMS khi phát hành bộ cài |
| 7 | **Thương hiệu `GstarBIM` trong `reader.html` & `#versions`** | **Cần xác nhận** | Xác nhận đổi sang `enjiBIM` hay giữ nguyên tên tài liệu tham khảo gốc trước chạy `preflight --production` |
