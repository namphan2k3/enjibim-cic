import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { EnjibimContent } from '../content/cms-runtime';
import type { UiCopy } from '../content/uiCopy';
import {
  getThankYouUrl,
  grantManualAccessSession,
  saveFormThanksSession,
  submitSupportDoc,
} from '../services/leadService';

export interface SupportDocModalProps {
  open: boolean;
  initialResourceId: string;
  onClose: () => void;
  content: EnjibimContent;
  ui: UiCopy;
  previewMode: boolean;
}

export function SupportDocModal({
  open,
  initialResourceId,
  onClose,
  content,
  ui,
  previewMode,
}: SupportDocModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { SUPPORT_MODAL } = content;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [resourceId, setResourceId] = useState(
    initialResourceId || SUPPORT_MODAL.resources[0]?.id || '',
  );
  const [userStatus, setUserStatus] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const [previewDone, setPreviewDone] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setResourceId(initialResourceId || SUPPORT_MODAL.resources[0]?.id || '');
      setStatus('');
      setPreviewDone(false);
      setConsent(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, initialResourceId, SUPPORT_MODAL.resources]);

  const selectedResource =
    SUPPORT_MODAL.resources.find((r) => r.id === resourceId) || SUPPORT_MODAL.resources[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !company.trim() || !resourceId) {
      setStatus(ui.common.requiredHintError);
      return;
    }
    if (!consent) {
      setStatus(ui.common.consentRequiredError);
      return;
    }

    setSubmitting(true);
    setStatus(ui.common.submittingLabel);

    const result = await submitSupportDoc(
      {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        company: company.trim(),
        resourceId,
        resourceName: selectedResource?.label || '',
        resourceCategory: selectedResource?.category || 'guide',
        userStatus,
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

    grantManualAccessSession();
    saveFormThanksSession({
      formType: 'support-doc',
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      selectedOption: selectedResource?.label || undefined,
      secondaryOption: userStatus.trim() || undefined,
      resourceId: selectedResource?.id || resourceId,
      submittedAt: Date.now(),
      submissionId: result.submissionId || '',
    });

    if (result.preview) {
      setPreviewDone(true);
      setStatus(ui.common.previewSubmittedNote);
    }

    onClose();
    window.location.assign(getThankYouUrl('support-doc', previewMode));
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="doctitle"
      id="docdialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="dialog-head">
        <div>
          <div className="eyebrow">{SUPPORT_MODAL.eyebrow}</div>
          <h3 id="doctitle">{SUPPORT_MODAL.title}</h3>
        </div>
        <button
          aria-label={ui.common.closeLabel}
          className="close"
          type="button"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <form className="form gateform" id="supportform" onSubmit={handleSubmit}>
        <p>{SUPPORT_MODAL.description}</p>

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
          <label className="full">
            {ui.formLabels.resource}
            <select
              name="resource_id"
              required
              value={resourceId}
              onChange={(e) => setResourceId(e.target.value)}
            >
              <option value="">{ui.formLabels.resourcePlaceholder}</option>
              {SUPPORT_MODAL.resources.map((res) => (
                <option key={res.id} value={res.id}>
                  {res.label}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            {ui.formLabels.userStatus}
            <select
              name="user_status"
              value={userStatus}
              onChange={(e) => setUserStatus(e.target.value)}
            >
              <option value="">{ui.formLabels.userStatusPlaceholder}</option>
              {SUPPORT_MODAL.userStatuses.map((st) => (
                <option key={st} value={st}>
                  {st}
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
          {SUPPORT_MODAL.consentText}
        </label>

        <button className="button" type="submit" disabled={submitting}>
          {submitting ? ui.common.submittingLabel : SUPPORT_MODAL.submitLabel}
        </button>

        {status ? (
          <div className="notice" role="status">
            {status}{' '}
            {previewDone ? (
              <a href="/reader.html" className="underline font-semibold">
                /reader.html ↗
              </a>
            ) : null}
          </div>
        ) : null}
      </form>
    </dialog>
  );
}
