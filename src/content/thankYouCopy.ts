import type { FormThanksType } from '../services/leadService';
import type { Locale } from './uiCopy';
import { TRIAL_VARIANT_VI } from './thankYouTrialCopy';
import { CONSULTATION_VARIANT_VI, SUPPORT_DOC_VARIANT_VI } from './thankYouVariantsCopy';

export interface ThankYouStepItem {
  lead: string;
  text: string;
  subItems?: string[];
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
}

export interface ThankYouResourceCard {
  id: string;
  icon: 'manual' | 'features' | 'versions' | 'trial';
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface ThankYouOptionOverride {
  subtitleNote?: string;
  steps: ThankYouStepItem[];
}

export interface ThankYouVariantCopy {
  documentTitle: string;
  eyebrow: string;
  headline: string;
  subtitlePrefix: string;
  subtitleSuffix: string;
  subtitleNoName: string;
  optionLabel: string;
  secondaryOptionLabel: string;
  stepsHeading: string;
  steps: ThankYouStepItem[];
  optionOverrides: Record<string, ThankYouOptionOverride>;
  primaryCta?: { label: string; href: string };
  fallbackTitle: string;
  fallbackBodyBeforeLink: string;
  fallbackBodyAfterLink: string;
  fallbackSignOff: string;
  gateEyebrow: string;
  gateTitle: string;
  gateMessage: string;
  gateCtaLabel: string;
  gateCtaHref: string;
  resourcesHeading: string;
  resources: ThankYouResourceCard[];
}

export interface ThankYouCopyBundle {
  companyLabel: string;
  emailLabel: string;
  fallbackWebsiteHref: string;
  fallbackWebsiteLabel: string;
  variants: Record<FormThanksType, ThankYouVariantCopy>;
}

const VI_COPY: ThankYouCopyBundle = {
  companyLabel: 'Đơn vị',
  emailLabel: 'Email',
  fallbackWebsiteHref: 'https://www.cic.com.vn/',
  fallbackWebsiteLabel: 'www.cic.com.vn',
  variants: {
    consultation: CONSULTATION_VARIANT_VI,
    trial: TRIAL_VARIANT_VI,
    'support-doc': SUPPORT_DOC_VARIANT_VI,
  },
};

const COPY_BY_LOCALE: Record<Locale, ThankYouCopyBundle> = {
  vi: VI_COPY,
};

export function getThankYouCopy(locale: Locale = 'vi'): ThankYouCopyBundle {
  return COPY_BY_LOCALE[locale] || COPY_BY_LOCALE.vi;
}
