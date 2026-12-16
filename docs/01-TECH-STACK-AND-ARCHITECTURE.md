# Công nghệ & Kiến trúc hệ thống — enjiBIM Landing (`cic-ldp-enjibim`)

Tài liệu này phân tích toàn bộ stack công nghệ đang dùng trong repo tham chiếu [`cic-ldp-enjicad`](https://github.com/appdev-cmd/cic-ldp-enjicad) và đề xuất kiến trúc chuẩn để nâng cấp hai file thiết kế thuần ([`index.html`](../index.html), [`reader.html`](../reader.html)) thành ứng dụng landing page hoàn chỉnh cho **enjiBIM**, sẵn sàng tích hợp CMS/Lead với CIC ERP và triển khai trên hạ tầng Viettel Cloud.

---

## 1. Phân tích Tech Stack từ `cic-ldp-enjicad`

Repo `cic-ldp-enjicad` được thiết kế theo hướng **tối giản dependency, tự chủ runtime, bảo mật chặt lớp proxy và prerender tĩnh chuẩn SEO**. Không dùng Next.js/Express để giảm bề mặt tấn công và dễ kiểm soát trên VM Linux nội bộ.

### 1.1. Bảng công nghệ cốt lõi (đối chiếu từ `cic-ldp-enjicad/package.json`)

| Thành phần | Công nghệ / Phiên bản trong `cic-ldp-enjicad` | Vai trò & Áp dụng cho `enjiBIM` |
|---|---|---|
| **UI Framework** | `react@^19.2.4`, `react-dom@^19.2.4` | Component hóa giao diện landing và trang trình đọc tài liệu (`/reader.html`) |
| **Ngôn ngữ** | `typescript@~5.7.2` | Kiểm soát kiểu dữ liệu UI và CMS Content Snapshot (`tsc --noEmit` trước khi build) |
| **Bundler / Dev Server** | `vite@^6.0.7`, `@vitejs/plugin-react@^4.3.4` | Build MPA 3 entries (`index.html`, `reader.html`, `thank-you.html`) và gắn `landingApi` middleware ở dev/preview |
| **Styling** | `tailwindcss@^3.4.17`, `postcss@^10.4.49`, `autoprefixer@^10.4.20` | Chuẩn hóa design tokens (`brand`, `ink`, `surface`) kết hợp CSS custom animations/SVG |
| **Icons** | `lucide-react@^0.577.0` | Bộ icon thống nhất (kết hợp SVG minh họa đặc thù của enjiBIM) |
| **SSR / Prerender** | `esbuild@0.25.12` + `react-dom/server` (`renderToString`) | Biên dịch `src/App.tsx` phía Node để render sẵn HTML tĩnh chuẩn SEO |
| **Runtime & Server** | Node.js ESM (`"type": "module"`), `node:http`, `node:crypto`, `node:stream` | Self-hosted HTTP server (`deploy/viettel/server.mjs`) sau Apache reverse proxy |
| **Testing** | `node --test` (`node:test` + `node:assert/strict`), `@types/node@^22.13.0` | Không cần Jest/Vitest; kiểm thử HTTP runtime, HMAC proxy, release worker & CMS build |
| **PDF Engine *(riêng enjiBIM)*** | `pdfjs-dist` *(hiện tại `reader.html` dùng `4.10.38` qua jsDelivr CDN)* | **Đề xuất cài gói npm `pdfjs-dist`** và self-host worker/cmaps/fonts trong `dist/` để loại bỏ phụ thuộc CDN ngoài và tương thích CSP |

### 1.2. Đặc điểm nổi bật của kiến trúc `cic-ldp-enjicad`

1. **Multi-locale Prerender + Inline Critical CSS**: `scripts/prerender.mjs` render HTML đầy đủ ra `dist/index.html` (và `dist/en/index.html`, `dist/cn/index.html` nếu bật đa ngôn ngữ), nhúng trực tiếp CSS chính vào `<style data-inline-main-css>`, sinh `canonical`, `hreflang`, thẻ Open Graph, Twitter Card, JSON-LD `SoftwareApplication`, `robots.txt`, `sitemap.xml` và file kiểm toàn vẹn `release.json` (`indexSha256`).
2. **CMS Content Contract có kiểm duyệt**: Nội dung không hardcode chết trong JSX mà đi qua `src/content/defaults.*.json` → `shared/content-contract.js` → `src/content/published.json`. Pipeline build **từ chối bản nháp (`draft`) trên production** và chặn tuyệt đối việc làm lộ bảng giá niêm yết nội bộ (`assertNoConfidentialPricing`).
3. **Live Preview qua `postMessage`**: Hỗ trợ `?cms-preview=1` để nhúng trong `<iframe>` của hệ thống CMS nội bộ (`https://erp.cic.com.vn`, `https://erp2.cic.com.vn`), nhận snapshot qua `cic-preview-content` và cập nhật giao diện tức thì mà không gọi API lead thật.
4. **Proxy ký HMAC-SHA256**: Mọi form trên landing gửi về `/api/*` nội bộ; lớp proxy kiểm tra Origin/Host, băm IP khách hàng bằng HMAC, ký payload bằng secret dùng chung (`ENJIBIM_LEAD_SECRET`) qua header `X-CIC-Timestamp` và `X-CIC-Signature` trước khi chuyển tiếp về CIC ERP (`/api/website/lead`).
5. **Release Worker nguyên tử (Atomic Symlink)**: `deploy/viettel/release-worker.mjs` chạy theo `systemd` timer, gọi RPC `mkt_site_claim_release` từ ERP, build thư mục ứng viên cô lập, xác minh `indexSha256`, rồi chuyển symlink `current` nguyên tử; lỗi sẽ tự giữ nguyên hoặc quay lại bản cũ.

---

## 2. Kiến trúc đích cho `enjiBIM`

### 2.1. Sơ đồ luồng Build, Runtime và Tích hợp ERP

```mermaid
flowchart LR
  subgraph CMS["CIC ERP / CMS"]
    ERPDB["mkt_site_pages & mkt_forms"]
    ERPRPC["ERP RPC & /api/website/*"]
  end

  subgraph Build["Build & Prerender Pipeline"]
    PREP["prepare-content.mjs + content-contract.js"]
    VITE["vite build (MPA: index, reader, thank-you)"]
    PRE["prerender.mjs (SSR + inline CSS + release.json)"]
    PREP --> VITE --> PRE
  end

  subgraph VM["Viettel VM (Apache + Node Runtime)"]
    APACHE["Apache 443 (SSL + X-CIC-Client-IP)"]
    NODE["server.mjs (127.0.0.1:PORT)"]
    STATIC["Static dist/ (index, reader, cam-on, PDF, assets)"]
    PROXY["api/_proxy.js (HMAC-SHA256 + LEAD_ACCEPTING gate)"]
    APACHE --> NODE
    NODE --> STATIC
    NODE --> PROXY
  end

  ERPDB -->|"Snapshot JSON"| PREP
  PRE -->|"Atomic symlink current/"| STATIC
  PROXY -->|"Signed POST + ipHash"| ERPRPC
  CMS -.->|"iframe ?cms-preview=1 (postMessage)"| NODE
```

### 2.2. Khác biệt kiến trúc cần thiết kế riêng cho `enjiBIM`

| Khía cạnh | `cic-ldp-enjicad` | Thiết kế cho `cic-ldp-enjibim` |
|---|---|---|
| **Tên miền & Template** | `https://enjicad.vn`, `template: 'enjicad-v1'`, `siteKey: 'cic-ldp-enjicad'` | `https://enjibim.vn` (staging: `https://staging.enjibim.vn`), `template: 'enjibim-v1'`, `siteKey: 'cic-ldp-enjibim'` |
| **Đa ngôn ngữ (i18n)** | Xuất bản ngay `vi / en / cn` | **Khởi đầu xuất bản `vi` tại `/`, kiến trúc sẵn sàng mở rộng**: giữ nguyên mô hình `published.locales[locale]`, `cms-runtime.ts` (`detectLocaleFromPath`, `localeBasePath`), không hardcode text trong JSX để khi cần thêm `en`/`cn` chỉ việc bổ sung `defaults.en.json` / `defaults.cn.json` và bật `ENABLED_LOCALES`. |
| **Số entry points (MPA)** | 1 entry: `index.html` | **3 entries**: `index.html` (landing chính), `reader.html` (trình đọc PDF online), và `thank-you.html` (trang cảm ơn `/cam-on/` tải bộ cài sau khi gửi lead). Tách chunk để landing chính không tải `pdfjs-dist`. |
| **Tài liệu hướng dẫn online** | Link PDF ngoài trong mục `ADVANTAGES.docs` | Tích hợp trực tiếp trình đọc PDF.js tại `/reader.html`, có mục lục theo tọa độ `topicY`, tìm kiếm full-text, hotspot trang 1 và chế độ toàn màn hình. |
| **Luồng Dùng thử & Lead** | 4 form: `enjicad-trial` (OTP + tải bộ cài ngay trên modal), `enjicad-quote`, `enjicad-lisp`, `enjicad-education` | **3 form**: Tư vấn/Báo giá/Hỗ trợ (`#contact`), Dùng thử 30 ngày (`#trialdialog` → gửi lead ERP + chuyển trang cảm ơn `/cam-on/` tải file), Đọc tài liệu (`#docdialog` → gửi lead ERP + mở `/reader.html`). |
| **Thư viện trình chiếu ảnh** | Ảnh tĩnh + mockup laptop | Gallery tương tác 4 nhóm ứng dụng + Lightbox zoom (`1.png`–`10.png`) + Sơ đồ SVG data flow 16 định dạng CAD/BIM. |

---

## 3. Chi tiết các phân hệ kỹ thuật

### 3.1. Build & Prerender Pipeline (`npm run build`)

Chuỗi lệnh build chuẩn kế thừa từ `cic-ldp-enjicad`:

```bash
node scripts/prepare-content.mjs && tsc && vite build && node scripts/prerender.mjs
```

1. **`scripts/prepare-content.mjs`**:
   - Nạp fallback mặc định theo danh sách `ENABLED_LOCALES` (hiện tại `['vi']`, sẵn sàng mở rộng `['vi', 'en', 'cn']`) từ `src/content/defaults.<loc>.json`.
   - Nếu có `SITE_SNAPSHOT_FILE` hoặc `SITE_CONTENT_URL` (bắt buộc `https://`), tải và validate qua `validateSnapshot()` trong `shared/content-contract.js`.
   - Chặn build nếu `LANDING_ENV === 'production'` mà dùng nguồn `bundled`, `approval !== 'approved'`, thiếu `version`, hoặc bật `SITE_ALLOW_DRAFT=1`.
   - Xuất `src/content/published.json` (giữ cấu trúc `{ schemaVersion, template, version, approval, locales: { vi, ... } }`) và `.cms-release.json`.
2. **`tsc`**: Kiểm tra toàn bộ TypeScript của landing chính, `src/reader/` và `src/thank-you/`.
3. **`vite build`**:
   - Khai báo Multi-Page App trong `vite.config.ts`:
     ```ts
     build: {
       rollupOptions: {
         input: {
           main: path.resolve(__dirname, 'index.html'),
           reader: path.resolve(__dirname, 'reader.html'),
           thankYou: path.resolve(__dirname, 'thank-you.html'),
         },
       },
     }
     ```
   - Tự động đóng gói hoặc copy tài nguyên `pdfjs-dist` (`pdf.worker.min.mjs`, `cmaps/`, `standard_fonts/`) vào `dist/pdfjs/` (qua plugin build hoặc script post-copy) để `/reader.html` không phụ thuộc `cdn.jsdelivr.net`.
4. **`scripts/prerender.mjs`**:
   - Mặc định `SITE_PUBLIC_ORIGIN = 'https://enjibim.vn'` (hoặc origin staging). Dùng `esbuild` biên dịch `src/App.tsx` và gọi `renderToString(<App initialLocale={locale} />)` tạo HTML sẵn nội dung cho từng locale đang bật (`dist/index.html`; khi mở rộng thêm ngôn ngữ sẽ sinh `dist/en/index.html`, `dist/cn/index.html` kèm `hreflang`).
   - Inline file CSS chính của landing vào `<style data-inline-main-css>` để tránh FOUC và đạt điểm LCP cao.
   - Sinh `SEO` metadata (`<title>`, `<meta name="description">`, `canonical`, `og:*`, `twitter:*`, JSON-LD `SoftwareApplication`), `dist/robots.txt`, `dist/sitemap.xml`, `dist/cms-release.json` và `dist/release.json` (ghi `indexSha256`).
   - Giữ cả `dist/reader.html` và trang cảm ơn (`dist/cam-on/index.html` hoặc `dist/thank-you.html`) ở trạng thái `noindex, nofollow` (`<meta name="robots" content="noindex,nofollow">`) và **không đưa vào `sitemap.xml`**.

### 3.2. CMS Live Preview & Widget Trợ lý AI BS3

- **CMS Preview (`?cms-preview=1`)**:
  - Giữ nguyên cơ chế trong `cic-ldp-enjicad/src/App.tsx`: khi URL có `?cms-preview=1`, ứng dụng đặt `window.__CIC_PREVIEW_MODE = true`, gửi `window.parent.postMessage({ type: 'cic-preview-ready' }, '*')` và lắng nghe sự kiện `cic-preview-content` từ các origin hợp lệ trong `VITE_CMS_PREVIEW_ORIGINS`.
  - Ở chế độ preview, các form gửi lead/tài liệu chạy qua mô phỏng hoàn chỉnh (báo trạng thái rõ *"chưa lưu lead thật"*) để QA có thể kiểm tra hết luồng UI trong CMS.
- **Trợ lý AI BS3**:
  - Khi không ở `previewMode` và có biến `VITE_BS3_ERP_ORIGIN`, `App.tsx` tự động nhúng script `${erpOrigin}/bs3-widget.js` với thuộc tính:
    - `data-site="cic-ldp-enjibim"`
    - `data-product="Phần mềm enjiBIM"`

### 3.3. Lớp API Proxy & Hợp đồng Lead (`api/` + `shared/server-request.js`)

Mọi form trên trình duyệt **không gọi thẳng sang ERP**, mà gọi cùng origin (`/api/*`). Cả `vite.config.ts` (dev/preview) và `deploy/viettel/server.mjs` (staging/production) dùng chung các handler trong `api/`.

#### Cơ chế bảo mật trong `api/_proxy.js` & `shared/server-request.js`
- **Kiểm tra Host & Origin**: `requestOrigin(req, env)` đảm bảo `req.headers.host` khớp `SITE_PUBLIC_ORIGIN` và `req.headers.origin` thuộc allowlist.
- **Xác định IP tin cậy**: `clientIp(req, env)` chỉ đọc `X-CIC-Client-IP` khi kết nối đến từ `TRUSTED_PROXY_IPS` (`127.0.0.1` — do Apache đặt lại và xóa header giả mạo từ client).
- **Khóa cổng tiếp nhận (`LEAD_ACCEPTING`)**:
  - Nếu `LANDING_ENV === 'staging'` hoặc `LEAD_ACCEPTING !== '1'` trên production → trả ngay `503` (`"Cổng tiếp nhận chưa được kích hoạt."`), không gửi dữ liệu về ERP.
- **Băm IP & Ký HMAC-SHA256**:
  - Secret: `ENJIBIM_LEAD_SECRET` (tối thiểu 32 ký tự, không tái sử dụng secret mặc định yếu).
  - `ipHash = HMAC-SHA256(secret, clientIp)`
  - Payload gửi tới ERP gồm `siteKey: 'cic-ldp-enjibim'`, `pageUrl`, `ipHash`, `submissionId`, `formKey`, `payload`, `touch` (UTM first/last từ `marketingTouch.ts`).
  - Header ký: `X-CIC-Timestamp` (epoch giây) và `X-CIC-Signature = HMAC-SHA256(secret, "${timestamp}.${body}")`.

#### Bảng ánh xạ Endpoint & FormKey đề xuất cho `enjiBIM`

| Luồng trên Landing | Endpoint nội bộ | ERP Endpoint | `formKey` | `signals` gắn sẵn | Ghi chú hành vi |
|---|---|---|---|---|---|
| **Form Tư vấn / Hỗ trợ** (`#contact`) | `POST /api/consultation` | `/api/website/lead` | `enjibim-consultation` | Theo `need`: `quote_request` / `demo_request` / `tech_support` | Kiểm tra honeypot, consent, độ dài field |
| **Form Dùng thử 30 ngày** (`#trialdialog`) | `POST /api/trial` | `/api/website/lead` | `enjibim-trial` | `['trial_30_days']` | Gửi lead kèm `job_title`, `use_case`. Thành công (`200 ok`) → lưu `sessionStorage` → chuyển hướng sang **`/cam-on/`** để tải bộ cài |
| **Form Đọc tài liệu online** (`#docdialog`) | `POST /api/support-doc` | `/api/website/lead` | `enjibim-support` | `['support_manual_request']` | Gửi kèm `resource_id`, `user_status`. Khi ERP trả `200 ok`, frontend đặt cờ session và chuyển sang `/reader.html` |

#### Thiết kế kiến trúc chuẩn cho luồng: Dùng thử → Gửi lead → Trang cảm ơn `/cam-on/` tải file

Để đáp ứng đồng thời **thu thập lead sạch về ERP**, **UX tải file mượt mà** và **đo lường chuyển đổi (Google Ads / GA4 / Meta Pixel)** mà không lộ link tải cho crawler hoặc người chưa đăng ký:

1. **Bước 1 — Submit & Chờ xác nhận từ ERP (`POST /api/trial`)**:
   - Người dùng điền `TrialModal` (`#trialdialog`) và bấm gửi. Frontend disable nút gửi, tạo `submissionId` (UUID v4) để chống gửi trùng.
   - Chỉ khi `POST /api/trial` trả `200 ok` từ ERP (hoặc mô phỏng khi `previewMode`), frontend ghi `sessionStorage.setItem('enjibim_trial_thanks', JSON.stringify({ name, useCase, submittedAt, submissionId }))` và điều hướng `window.location.assign('/cam-on/')` (nếu đa ngôn ngữ sau này là `/en/thank-you/`).
   - Nếu ERP lỗi hoặc cổng đóng (`503`), giữ nguyên modal và báo lỗi rõ ràng để khách không bị chuyển nhầm sang trang cảm ơn.
2. **Bước 2 — Trang Cảm ơn & Tải file (`thank-you.html` tại `/cam-on/`)**:
   - **Kiểm tra phiên truy cập (Gate)**: Đọc `sessionStorage.enjibim_trial_thanks`. Nếu truy cập trực tiếp `/cam-on/` khi chưa gửi form, chỉ hiển thị thông báo mời quay lại `/#trialdialog` — **không render URL tải file trong DOM**.
   - **Cấu hình bộ cài từ CMS (`TRIAL_THANKS.installers`)**: Hiển thị thẻ tải file (tên bản, hệ điều hành, dung lượng, yêu cầu cấu hình tối thiểu, nút tải bộ cài `https://...` từ CMS hoặc `/api/download-file` nếu proxy qua ERP).
   - **Graceful fallback khi chưa có file bộ cài**: Nếu `downloadUrl` trong CMS đang để rỗng `""`, trang `/cam-on/` vẫn cảm ơn và hiển thị thông báo *"Đội ngũ kỹ thuật CIC đã tiếp nhận đăng ký và sẽ gửi bộ cài qua email/điện thoại trong thời gian sớm nhất"*, đồng thời gợi ý nút mở ngay trình đọc tài liệu hướng dẫn `/reader.html` (cấp sẵn quyền đọc cho khách vừa đăng ký dùng thử).
   - **SEO & Conversion Tracking**: Đặt `<meta name="robots" content="noindex,nofollow">` + header `X-Robots-Tag: noindex, nofollow`, loại khỏi `sitemap.xml` để Google không index trang tải file, nhưng giữ URL cố định `/cam-on/` giúp team Marketing gắn trigger đo lường chuyển đổi dễ dàng.
3. **Khả năng nâng cấp bảo mật giai đoạn 2 (nếu cần)**:
   - Nếu sau này cần chặn email giả hoặc giới hạn lượt tải file nặng, chỉ cần thêm bước xác thực OTP (`/api/download-otp`, `/api/download-verify`) và stream file qua token 64-hex (`/api/download-file?token=...`) từ `cic-ldp-enjicad` mà không phải thay đổi giao diện landing chính.

### 3.4. Production Runtime & Tự động phát hành trên Viettel VM (`deploy/viettel/`)

Kế thừa hoàn toàn mô hình đã vận hành cho `enjiCAD` trên VM Viettel (`Apache` làm TLS terminator + `systemd` chạy Node loopback):

1. **`deploy/viettel/server.mjs`**:
   - Chỉ lắng nghe `127.0.0.1:<PORT>` với `PORT` cấu hình sau qua biến môi trường trong `/etc/cic-enjibim-<env>.env` (không hardcode, chọn port trống trên VM tách biệt với `enjiCAD`).
   - Hỗ trợ route sạch `/cam-on` và `/cam-on/` phục vụ `dist/thank-you.html` (hoặc `dist/cam-on/index.html`) kèm header `X-Robots-Tag: noindex, nofollow`.
   - Từ chối sai `Host` với mã `421` (chỉ nhận `enjibim.vn` ở production và `staging.enjibim.vn` ở staging).
   - Chặn path traversal (`.env`, `..`, null byte).
   - Thiết lập security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy: frame-ancestors https://erp2.cic.com.vn https://erp.cic.com.vn`, và `X-Robots-Tag: noindex, nofollow, noarchive` cho staging (cũng như cho `/reader.html`, `/cam-on/` và tệp `.pdf`).
   - Endpoint giám sát:
     - `GET /healthz` → trả `{ ok: true, mode, leadsEnabled }`.
     - `GET /readyz` → đọc `dist/index.html` và `dist/release.json`, xác thực `indexSha256` khớp trước khi trả `200`.
   - Hỗ trợ `withdrawn: true` từ ERP để tạm ngừng công bố trang an toàn.
2. **`deploy/viettel/release-worker.mjs`**:
   - Chạy dưới user riêng `landingbuild`, polling qua `cic-enjibim-release@.timer`.
   - Khi có bản publish mới từ CMS, clone mã nguồn sạch sang thư mục `<job.id>-<job.lease_id>`, ghi `snapshot.json`, chạy `tsc` + `prepare-content` + `vite build` + `prerender`, đối chiếu `indexSha256`, rồi hoán đổi symlink `current` nguyên tử và báo `mkt_site_finish_release`.
3. **Apache & Systemd Hardening**:
   - Systemd unit (`cic-enjibim-web@.service`, `cic-enjibim-release@.service`) chạy với `ProtectSystem=strict`, `ProtectHome=true`, `NoNewPrivileges=true`, `InaccessiblePaths=/opt/cic-erp-viettel /root`, `MemoryMax` giới hạn tài nguyên.
   - Apache xóa các header giả mạo (`RequestHeader unset X-CIC-Client-IP`, `X-Forwarded-*`) và gán lại `X-CIC-Client-IP "expr=%{CONN_REMOTE_ADDR}"` trước khi proxy vào loopback.

### 3.5. Kiểm thử & Cổng chất lượng (`scripts/` & `tests/`)

Lệnh cổng nghiệm thu tổng hợp trước mọi commit/release: **`npm run ci:gate`** (`secret-scan` → `tsc --noEmit` → `test:cms-build` → `test:runtime` → `preflight`).

| Script | Mục đích | Tiêu chuẩn đạt |
|---|---|---|
| `npm run security:secrets` | Chạy `scripts/secret-scan.mjs` | Phát hiện sớm khóa bí mật, `.env` hoặc private key bị theo dõi trong Git |
| `npm run test:runtime` | Chạy `node --test tests/*.test.mjs` | Kiểm tra HTTP routes, host check, 503 khi cổng đóng, ký HMAC, release worker rollback và **`tests/governance.test.mjs`** (`<= 450` dòng/file trong `src/**`, anti-cramming, cấm import/CDN trái quy định) |
| `npm run test:cms-build` | Chạy `scripts/verify-cms-build.mjs` | Xác nhận chặn draft, chặn giá nội bộ, build ra đủ route + `release.json` |
| `npm run preflight` | Chạy `scripts/preflight-release.mjs` | Chặn mọi liên kết Google Form, placeholder text (`demo`, `chưa kết nối`, `GstarBIM`), thiếu asset bắt buộc |
| `npm run ci:gate` | Chạy chuỗi toàn bộ cổng kiểm soát | Bắt buộc **0 lỗi, 0 blocker** trước khi commit hoặc bàn giao |
| `npm run smoke` | Chạy `scripts/smoke-release.mjs` | Kiểm tra sau deploy (`healthz`, `readyz`, HTML lang, `/reader.html`, `/cam-on/`, security headers, path traversal, không POST tạo lead rác khi cổng mở) |
