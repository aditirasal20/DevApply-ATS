import { LogoMark } from './Logo';
import { IconCopy, IconDownload, IconFail, IconRetry } from './icons';

export function Spinner() {
  return <span className="spinner" aria-hidden="true"><i /><i /><i /></span>;
}

export function PageLoader({ children, full = false }) {
  return (
    <div className={`loading-state ${full ? 'loading-state--full' : ''}`} role="status">
      <LogoMark size={56} className="logo-mark--loading" />
      <span className="loader-track" aria-hidden="true" />
      <span className="label">{children}</span>
    </div>
  );
}

export function PageHeader({ index, section, title, description, icon: Icon, children }) {
  return (
    <header className="page-head">
      <div className="page-head__meta">
        <span className="page-head__index">{index}</span>
        <span className="label">{section}</span>
        {Icon && <Icon size={22} />}
      </div>
      <div className="page-head__body">
        <h1>{title}</h1>
        <div className="page-head__aside">
          <p>{description}</p>
          {children}
        </div>
      </div>
    </header>
  );
}

export function ErrorBanner({ children, onRetry }) {
  return (
    <div className="error-banner" role="alert">
      <IconFail size={20} />
      <span className="error-banner__text">{children}</span>
      {onRetry && <button type="button" className="btn btn--outline btn--sm" onClick={onRetry}><IconRetry size={16} />Retry</button>}
    </div>
  );
}

export function PanelHead({ title, icon: Icon, as = 'h2', children }) {
  const Heading = as;
  return (
    <div className="panel-head">
      <Heading className="panel-head__title">{Icon && <Icon size={18} />}{title}</Heading>
      {children}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, children, busy = false }) {
  return (
    <div className={`empty-state ${busy ? 'is-busy' : ''}`}>
      <div className="empty-state__art" aria-hidden="true">
        {Icon && <Icon size={30} />}
        <span /><span /><span />
      </div>
      <div>
        {title && <h3>{title}</h3>}
        <p>{children}</p>
      </div>
    </div>
  );
}

export function Meter({ value }) {
  return (
    <div className="meter" aria-hidden="true">
      <div className="meter__fill" style={{ width: `${value}%` }} />
    </div>
  );
}

export function ResultActions({ onCopy, onDownload, copyLabel = 'Copy' }) {
  return (
    <div className="result-actions">
      <button type="button" onClick={onCopy} className="btn btn--outline btn--sm"><IconCopy size={16} />{copyLabel}</button>
      <button type="button" onClick={onDownload} className="btn btn--primary btn--sm"><IconDownload size={16} />Download</button>
    </div>
  );
}
