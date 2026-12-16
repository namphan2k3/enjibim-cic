/** Validate JSON against the enjiBIM renderer's shapes; never accept executable code. */
const SUPPORTED_TEMPLATES = new Set(['enjibim-v1']);

const DYNAMIC_ID_PATHS = [
  '.NAV.items.',
  '.EXCHANGE.groups.',
  '.EXCHANGE.nodes.',
  '.WORKFLOW_STRIP.items.',
  '.FEATURES.cards.',
  '.shots.',
  '.ECOSYSTEM.items.',
  '.SUPPORT.shortcuts.',
  '.VERSIONS.items.',
  '.FAQ.items.',
  '.TRIAL_THANKS.installers.',
  '.SUPPORT_MODAL.resources.',
  '.READER_CONFIG.tocItems.',
  '.READER_CONFIG.chapters.',
  '.READER_CONFIG.hotspots.',
];

const OPTIONAL_URL_KEYS = new Set(['href', 'youtubeEmbedUrl', 'creditHref']);

const CONFIDENTIAL_PRICE_RE =
  /(?:\b\d{1,3}(?:[.,]\d{3}){2,}\s*(?:đ|vnđ|vnd|usd|\$)(?=$|[\s.,;:/)\]])|\$\s*\d{2,}|\b\d+(?:[.,]\d+)?\s*(?:triệu|tr)\s*(?:đ|vnđ|vnd)?(?=$|[\s.,;:/)\]])|\b\d{1,3}(?:[.,]\d{3}){2,}\s*\/?\s*(?:năm|user|seat|license|bản))/i;

export function assertNoConfidentialPricing(content) {
  const visit = (node, trail) => {
    if (typeof node === 'string') {
      if (CONFIDENTIAL_PRICE_RE.test(node)) {
        throw new Error(`Không được công khai giá niêm yết nội bộ trong nội dung công khai (${trail}).`);
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((item, idx) => visit(item, `${trail}.${idx}`));
      return;
    }
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        visit(v, `${trail}.${k}`);
      }
    }
  };
  visit(content, 'content');
}

export function validateSnapshot(snapshot, defaults) {
  if (!snapshot || snapshot.schemaVersion !== 1 || !SUPPORTED_TEMPLATES.has(snapshot.template)) {
    throw new Error('Sai phiên bản template.');
  }
  if (JSON.stringify(snapshot).length > 500_000) {
    throw new Error('Nội dung quá lớn.');
  }

  const visit = (value, shapes, trail, depth = 0) => {
    if (depth > 16) throw new Error(`Nội dung quá sâu: ${trail}`);

    if (Array.isArray(value)) {
      const templates = shapes.filter(Array.isArray).flat();
      if (!templates.length || value.length > 100) {
        throw new Error(`Danh sách không hợp lệ: ${trail}`);
      }
      const allowEmpty = templates.every((item) => typeof item === 'string');
      if (!allowEmpty && !value.length) {
        throw new Error(`Danh sách rỗng không hợp lệ: ${trail}`);
      }
      const ids = value.filter((v) => v && typeof v === 'object' && v.id).map((v) => v.id);
      if (new Set(ids).size !== ids.length) throw new Error(`Mã bị trùng: ${trail}`);
      value.forEach((item, i) => visit(item, templates, `${trail}.${i}`, depth + 1));
      return;
    }

    if (value && typeof value === 'object') {
      let objects = shapes.filter((v) => v && typeof v === 'object' && !Array.isArray(v));
      if (typeof value.kind === 'string') objects = objects.filter((o) => o.kind === value.kind);
      if (!objects.length) throw new Error(`Sai kiểu nội dung: ${trail}`);

      const keys = new Set(objects.flatMap(Object.keys));
      for (const key of Object.keys(value)) {
        if (!keys.has(key) || ['__proto__', 'constructor', 'prototype'].includes(key)) {
          throw new Error(`Trường không được hỗ trợ: ${trail}.${key}`);
        }
        visit(
          value[key],
          objects.filter((o) => key in o).map((o) => o[key]),
          `${trail}.${key}`,
          depth + 1,
        );
      }
      if (!objects.some((o) => Object.keys(o).every((key) => key in value))) {
        throw new Error(`Thiếu trường: ${trail}`);
      }
      return;
    }

    if (!shapes.some((v) => typeof v === typeof value) || value == null) {
      throw new Error(`Sai kiểu dữ liệu: ${trail}`);
    }

    const key = trail.split('.').at(-1) || '';
    const dynamicId =
      key === 'id' &&
      DYNAMIC_ID_PATHS.some((prefix) => trail.includes(prefix)) &&
      /^[a-z0-9-]{1,80}$/.test(value);

    if (!dynamicId && ['id', 'kind', 'actionType'].includes(key) && !shapes.includes(value)) {
      throw new Error(`Giá trị cấu trúc không hợp lệ: ${trail}`);
    }

    if (typeof value === 'number' && (!Number.isFinite(value) || Math.abs(value) > 1e12)) {
      throw new Error(`Số không hợp lệ: ${trail}`);
    }

    if (typeof value === 'string') {
      if (value.length > 12_000 || /[\u0000-\u0008]/.test(value)) {
        throw new Error(`Chuỗi không hợp lệ: ${trail}`);
      }
      if (key === 'downloadUrl' && value !== '' && !/^https:\/\//i.test(value)) {
        throw new Error(`Liên kết tải bộ cài phải bắt đầu bằng https:// hoặc để trống: ${trail}`);
      }
      if (key === 'fileName' && value !== '' && !/^[A-Za-z0-9._-]{1,200}$/.test(value)) {
        throw new Error(`Tên tệp bộ cài không hợp lệ: ${trail}`);
      }
      if (
        /^(src|image|logo|logoMark|adcIcon|bgImage|href|pdfUrl|websiteHref|creditHref|youtubeEmbedUrl)$/i.test(key) &&
        !(OPTIONAL_URL_KEYS.has(key) && value === '') &&
        !/^(\/(?!\/)|https:\/\/|#|mailto:|tel:)/i.test(value)
      ) {
        throw new Error(`Đường dẫn không an toàn: ${trail}`);
      }
    }
  };

  visit(snapshot.content, [defaults.content], 'content');
  assertNoConfidentialPricing(snapshot.content);
  return snapshot;
}
