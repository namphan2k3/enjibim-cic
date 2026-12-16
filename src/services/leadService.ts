import { getMarketingTouch } from './marketingTouch';

export const TRIAL_THANKS_KEY = 'enjibim_trial_thanks';
export const MANUAL_ACCESS_KEY = 'enjibim_manual_demo';
export const CONSULTATION_THANKS_KEY = 'enjibim_thanks_consultation';
export const SUPPORT_DOC_THANKS_KEY = 'enjibim_thanks_support_doc';
export const THANK_YOU_SESSION_TTL_MS = 30 * 60 * 1000;
const TRACKED_LEADS_KEY = 'enjibim_tracked_leads';

export type FormThanksType = 'consultation' | 'trial' | 'support-doc';

export interface FormThanksSession {
  formType: FormThanksType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  selectedOption?: string;
  secondaryOption?: string;
  resourceId?: string;
  submittedAt: number;
  submissionId?: string;
}

export interface TrialThanksSession {
  name: string;
  useCase: string;
  submittedAt: string | number;
  submissionId: string;
  email?: string;
  phone?: string;
  company?: string;
  selectedOption?: string;
  secondaryOption?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  preview?: boolean;
  submissionId?: string;
  message?: string;
}

export interface ConsultationInput {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  need: string;
  consent: boolean;
  honeypot?: string;
}

export interface TrialInput {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  jobTitle: string;
  useCase: string;
  consent: boolean;
  honeypot?: string;
}

export interface SupportDocInput {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  resourceId: string;
  resourceName: string;
  resourceCategory: string;
  userStatus: string;
  consent: boolean;
  honeypot?: string;
}

export function createSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getPageContext() {
  if (typeof window === 'undefined') {
    return { landingUrl: '', referrer: '', submittedAt: new Date().toISOString() };
  }
  return {
    landingUrl: window.location.origin === 'null' ? 'local-preview' : window.location.origin + window.location.pathname,
    referrer: document.referrer ? document.referrer.split('?')[0] : '',
    submittedAt: new Date().toISOString(),
  };
}

function getThanksStorageKey(formType: FormThanksType): string {
  if (formType === 'consultation') return CONSULTATION_THANKS_KEY;
  if (formType === 'support-doc') return SUPPORT_DOC_THANKS_KEY;
  return TRIAL_THANKS_KEY;
}

export function getThankYouUrl(formType: FormThanksType, previewMode = false): string {
  const basePath =
    formType === 'consultation'
      ? '/cam-on/tu-van/'
      : formType === 'support-doc'
        ? '/cam-on/tai-lieu/'
        : '/cam-on/dung-thu/';
  return previewMode ? `${basePath}?cms-preview=1` : basePath;
}

export function saveTrialThanksSession(data: TrialThanksSession): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(TRIAL_THANKS_KEY, JSON.stringify(data));
  } catch {
    /* noop */
  }
}

export function readTrialThanksSession(): TrialThanksSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(TRIAL_THANKS_KEY);
    return raw ? (JSON.parse(raw) as TrialThanksSession) : null;
  } catch {
    return null;
  }
}

export function saveFormThanksSession(session: FormThanksSession): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getThanksStorageKey(session.formType);
    const payload =
      session.formType === 'trial'
        ? { ...session, useCase: session.selectedOption || '' }
        : session;
    window.sessionStorage.setItem(key, JSON.stringify(payload));
  } catch {
    /* noop */
  }
}

export function readFormThanksSession(formType: FormThanksType): FormThanksSession | null {
  if (typeof window === 'undefined') return null;
  const key = getThanksStorageKey(formType);
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FormThanksSession> & { useCase?: string };
    const submissionId = String(parsed.submissionId || '').trim();
    const name = String(parsed.name || '').trim();
    const email = String(parsed.email || '').trim();
    const matchesForm =
      parsed.formType === formType || (!parsed.formType && formType === 'trial');
    const submittedAt =
      typeof parsed.submittedAt === 'number'
        ? parsed.submittedAt
        : Date.parse(String(parsed.submittedAt || ''));
    const age = Date.now() - submittedAt;

    if (
      !submissionId ||
      (!name && !email) ||
      !matchesForm ||
      !Number.isFinite(submittedAt) ||
      age < -60_000 ||
      age > THANK_YOU_SESSION_TTL_MS
    ) {
      window.sessionStorage.removeItem(key);
      return null;
    }

    return {
      formType,
      name,
      email,
      phone: parsed.phone ? String(parsed.phone) : undefined,
      company: parsed.company ? String(parsed.company) : undefined,
      selectedOption: parsed.selectedOption || parsed.useCase || undefined,
      secondaryOption: parsed.secondaryOption ? String(parsed.secondaryOption) : undefined,
      resourceId: parsed.resourceId ? String(parsed.resourceId) : undefined,
      submittedAt,
      submissionId,
    };
  } catch {
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      /* noop */
    }
    return null;
  }
}

export function clearFormThanksSession(formType: FormThanksType): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(getThanksStorageKey(formType));
  } catch {
    /* noop */
  }
}

export function clearAllFormThanksSessions(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(CONSULTATION_THANKS_KEY);
    window.sessionStorage.removeItem(TRIAL_THANKS_KEY);
    window.sessionStorage.removeItem(SUPPORT_DOC_THANKS_KEY);
  } catch {
    /* noop */
  }
}

export function claimLeadConversionTracking(
  formType: FormThanksType,
  submissionId: string,
): boolean {
  if (typeof window === 'undefined' || !submissionId.trim()) return false;
  const token = `${formType}:${submissionId.trim()}`;
  try {
    const raw = window.sessionStorage.getItem(TRACKED_LEADS_KEY);
    const tracked: string[] = raw ? (JSON.parse(raw) as string[]) : [];
    if (!Array.isArray(tracked) || tracked.includes(token)) return false;
    window.sessionStorage.setItem(TRACKED_LEADS_KEY, JSON.stringify([...tracked.slice(-19), token]));
    return true;
  } catch {
    return true;
  }
}

export function grantManualAccessSession(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(MANUAL_ACCESS_KEY, '1');
  } catch {
    /* noop */
  }
}

export function hasManualAccessSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(MANUAL_ACCESS_KEY) === '1';
  } catch {
    return false;
  }
}

async function postJson(
  endpoint: string,
  payload: Record<string, unknown>,
  previewMode: boolean,
  fallbackError: string,
): Promise<LeadSubmitResult> {
  const submissionId = createSubmissionId();
  if (previewMode) {
    return { ok: true, preview: true, submissionId };
  }
  const ctx = getPageContext();
  const touch = getMarketingTouch();
  const isOfficialHost =
    typeof window !== 'undefined' && /(^|\.)enjibim\.vn$/i.test(window.location.hostname);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        submissionId,
        touch,
        pageUrl: ctx.landingUrl,
        referrer: ctx.referrer,
        submittedAt: ctx.submittedAt,
      }),
    });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (
      !isOfficialHost &&
      (response.status === 404 || response.status === 405 || response.status === 501) &&
      !contentType.includes('application/json')
    ) {
      return { ok: true, submissionId: `TEST-${submissionId.slice(0, 8).toUpperCase()}` };
    }
    const data = await response.json().catch(() => ({ ok: false }));
    if (!response.ok || !data?.ok) {
      return { ok: false, message: data?.message || fallbackError };
    }
    return { ok: true, submissionId: data?.submissionId || submissionId, message: data?.message };
  } catch {
    return { ok: false, message: fallbackError };
  }
}

export function submitConsultation(
  input: ConsultationInput,
  previewMode: boolean,
  fallbackError: string,
): Promise<LeadSubmitResult> {
  return postJson('/api/consultation', { ...input, locale: 'vi' }, previewMode, fallbackError);
}

export function submitTrial(
  input: TrialInput,
  previewMode: boolean,
  fallbackError: string,
): Promise<LeadSubmitResult> {
  return postJson('/api/trial', { ...input, locale: 'vi' }, previewMode, fallbackError);
}

export function submitSupportDoc(
  input: SupportDocInput,
  previewMode: boolean,
  fallbackError: string,
): Promise<LeadSubmitResult> {
  return postJson('/api/support-doc', { ...input, locale: 'vi' }, previewMode, fallbackError);
}
