import { useEffect, useState, type FormEvent } from 'react';
import { resolvePublicAsset, type EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import { motionDelay } from '../lib/motion';
import { getThankYouUrl, saveFormThanksSession, submitConsultation } from '../services/leadService';

export interface ContactSectionProps {
  content: EnjibimContent;
  ui: UiCopy;
  selectedNeed: string;
  onChangeNeed: (need: string) => void;
  previewMode: boolean;
}

export function ContactSection({
  content,
  ui,
  selectedNeed,
  onChangeNeed,
  previewMode,
}: ContactSectionProps) {
  const { CONTACT } = content;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (selectedNeed && CONTACT.needs.includes(selectedNeed)) return;
    if (CONTACT.needs.length > 0) onChangeNeed(CONTACT.needs[0]);
  }, [CONTACT.needs, selectedNeed, onChangeNeed]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setStatus(ui.common.requiredHintError);
      return;
    }
    if (!consent) {
      setStatus(ui.common.consentRequiredError);
      return;
    }
    setSubmitting(true);
    setStatus(ui.common.submittingLabel);

    const result = await submitConsultation(
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        company: company.trim(),
        need: selectedNeed || CONTACT.needs[0],
        consent,
        honeypot,
      },
      previewMode,
      ui.common.submitErrorFallback,
    );

    setSubmitting(false);
    if (!result.ok) {
      setStatus(result.message || ui.common.submitErrorFallback);
      return;
    }

    const chosenNeed = selectedNeed || CONTACT.needs[0] || '';
    saveFormThanksSession({
      formType: 'consultation',
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      selectedOption: chosenNeed,
      submittedAt: Date.now(),
      submissionId: result.submissionId || '',
    });

    setStatus(result.preview ? ui.common.previewSubmittedNote : CONTACT.successMessage);
    window.location.assign(getThankYouUrl('consultation', previewMode));
  };

  return (
    <section className="section banner contact-photo" id="contact">
      <img
        className="contact-bg"
        src={resolvePublicAsset(CONTACT.bgImage)}
        alt=""
        loading="lazy"
        width={1920}
        height={1280}
      />
      <div className="contact-shade" aria-hidden="true" />

      <div className="wrap split">
        <div data-motion="left">
          <div className="eyebrow" style={{ color: '#ffc4a0' }}>
            {CONTACT.eyebrow}
          </div>
          <h2>
            {CONTACT.titleLine1}
            <br />
            {CONTACT.titleLine2}
          </h2>
          <p>{CONTACT.subtitle}</p>
        </div>

        <form
          className="form gateform"
          id="lead"
          data-motion="right"
          style={motionDelay(80)}
          onSubmit={handleSubmit}
        >
          <h3>{CONTACT.formTitle}</h3>
          <p>{CONTACT.formHint}</p>

          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only-honeypot"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />

          <div className="fields">
            <label>
              {ui.formLabels.fullName}
              <input
                autoComplete="name"
                name="full_name"
                placeholder={ui.formLabels.fullNamePlaceholder}
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </label>
            <label>
              {ui.formLabels.phone}
              <input
                autoComplete="tel"
                name="phone"
                type="tel"
                placeholder={ui.formLabels.phonePlaceholder}
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
            <label>
              {ui.formLabels.email}
              <input
                autoComplete="email"
                name="email"
                type="email"
                placeholder={ui.formLabels.emailPlaceholder}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              {ui.formLabels.company}
              <input
                autoComplete="organization"
                name="company"
                placeholder={ui.formLabels.companyPlaceholder}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </label>
            <label className="full">
              {ui.formLabels.need}
              <select
                id="need"
                name="need"
                value={selectedNeed}
                onChange={(e) => onChangeNeed(e.target.value)}
              >
                {CONTACT.needs.map((need) => (
                  <option key={need} value={need}>
                    {need}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="consent" style={{ marginTop: 12 }}>
            <input
              name="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            {CONTACT.consentText}
          </label>

          <button className="button fx-btn fx-shine" type="submit" disabled={submitting}>
            {submitting ? ui.common.submittingLabel : CONTACT.submitLabel}
          </button>

          {status ? (
            <div className="notice" id="formstatus" role="status">
              {status}
            </div>
          ) : null}
        </form>
      </div>

      {CONTACT.creditLabel && CONTACT.creditHref ? (
        <div className="contact-credit">
          <a href={CONTACT.creditHref} target="_blank" rel="noopener noreferrer">
            {CONTACT.creditLabel} ↗
          </a>
        </div>
      ) : null}
    </section>
  );
}
