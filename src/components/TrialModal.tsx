import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import {
  getThankYouUrl,
  grantManualAccessSession,
  saveFormThanksSession,
  submitTrial,
} from '../services/leadService';

export interface TrialModalProps {
  open: boolean;
  onClose: () => void;
  content: EnjibimContent;
  ui: UiCopy;
  previewMode: boolean;
}

export function TrialModal({ open, onClose, content, ui, previewMode }: TrialModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { TRIAL_MODAL } = content;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [useCase, setUseCase] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [previewDone, setPreviewDone] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setStatus('');
      setPreviewDone(false);
      setConsent(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !company.trim()) {
      setStatus(ui.common.requiredHintError);
      return;
    }
    if (!consent) {
      setStatus(ui.common.consentRequiredError);
      return;
    }

    setSubmitting(true);
    setStatus(ui.common.submittingLabel);

    const result = await submitTrial(
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        company: company.trim(),
        jobTitle,
        useCase,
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

    saveFormThanksSession({
      formType: 'trial',
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      selectedOption: useCase.trim() || undefined,
      secondaryOption: jobTitle.trim() || undefined,
      submittedAt: Date.now(),
      submissionId: result.submissionId || '',
    });
    grantManualAccessSession();

    if (result.preview) {
      setPreviewDone(true);
      setStatus(ui.common.previewSubmittedNote);
    }

    onClose();
    window.location.assign(getThankYouUrl('trial', previewMode));
  };

  return (
    <dialog
      ref={dialogRef}
      id="trialdialog"
      aria-labelledby="trial-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="dialog-head">
        <div>
          <div className="eyebrow">{TRIAL_MODAL.eyebrow}</div>
          <h2 id="trial-title">{TRIAL_MODAL.title}</h2>
        </div>
        <button
          className="close"
          type="button"
          aria-label={ui.common.closeLabel}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <form className="form gateform" id="trialform" onSubmit={handleSubmit}>
        <h3>{TRIAL_MODAL.formTitle}</h3>
        <p>{TRIAL_MODAL.formHint}</p>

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
            {ui.formLabels.company} *
            <input
              autoComplete="organization"
              name="company"
              placeholder={ui.formLabels.companyOrPersonalPlaceholder}
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </label>
          <label>
            {ui.formLabels.jobTitle}
            <select
              name="job_title"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            >
              <option value="">{ui.formLabels.jobTitlePlaceholder}</option>
              {TRIAL_MODAL.jobTitles.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <label>
            {ui.formLabels.useCase}
            <select
              name="use_case"
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
            >
              <option value="">{ui.formLabels.useCasePlaceholder}</option>
              {TRIAL_MODAL.useCases.map((uc) => (
                <option key={uc} value={uc}>
                  {uc}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="consent">
          <input
            name="consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          {TRIAL_MODAL.consentText}
        </label>

        <button className="button" type="submit" disabled={submitting}>
          {submitting ? ui.common.submittingLabel : TRIAL_MODAL.submitLabel}
        </button>

        {status ? (
          <div className="notice" role="status">
            {status}{' '}
            {previewDone ? (
              <a href="/cam-on/?cms-preview=1" className="underline font-semibold">
                /cam-on/ ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </form>
    </dialog>
  );
}
