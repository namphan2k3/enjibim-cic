export interface ReaderGateProps {
  title: string;
  message: string;
  ctaLabel: string;
}

export function ReaderGate({ title, message, ctaLabel }: ReaderGateProps) {
  return (
    <div id="gate" className="gate">
      <h2>{title}</h2>
      <p>{message}</p>
      <a className="btn primary" href="/#support">
        {ctaLabel}
      </a>
    </div>
  );
}
