import Link from 'next/link';
import type { ReactNode } from 'react';
import { LegalToc } from '@/components/legal/legal-toc';
import { isPlaceholder, LEGAL, LEGAL_DETAILS_COMPLETE } from '@/lib/legal';
import './legal-document.css';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export interface LegalHighlight {
  icon: 'shield' | 'pin' | 'eye' | 'user' | 'card' | 'file';
  title: string;
  text: ReactNode;
}

/** A value from src/lib/legal.ts. Unfilled placeholders are highlighted so they stand out. */
export function LegalValue({ value }: { value: string }) {
  return isPlaceholder(value) ? <mark className="legal-placeholder">{value}</mark> : value;
}

const ICON_PATHS: Record<LegalHighlight['icon'], ReactNode> = {
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </>
  ),
  eye: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c5.5 0 9 6 9 6a15.4 15.4 0 0 1-2.6 3.3M6.6 6.6C4.3 8.1 3 12 3 12s3.5 6 9 6c1.6 0 3-.4 4.3-1.1" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.5 3.6-5.5 7-5.5s6.2 2 7 5.5" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2.5" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  file: (
    <>
      <path d="M7 3h7l4 4v14H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
      <path d="M14 3v4h4M9.5 12h5M9.5 15.5h5" />
    </>
  ),
};

function Icon({ name }: { name: LegalHighlight['icon'] }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/** Plain page header for legal documents: breadcrumb, title and a one-line description,
 * aligned with the document column rather than centred marketing-style. */
export function LegalHero({
  title,
  lead,
  current,
}: {
  title: string;
  lead: string;
  current: string;
}) {
  return (
    <header className="legal-hero">
      <div className="landing-container legal-hero-inner">
        <nav className="legal-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Clickforms</Link>
          <span aria-hidden="true">/</span>
          <span>Legal</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{current}</span>
        </nav>
        <h1>{title}</h1>
        <p>{lead}</p>
        <div className="legal-hero-tabs" role="navigation" aria-label="Legal documents">
          <Link
            href="/privacy"
            className={
              current === 'Privacy Policy'
                ? 'legal-hero-tab legal-hero-tab--active'
                : 'legal-hero-tab'
            }
            aria-current={current === 'Privacy Policy' ? 'page' : undefined}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className={
              current === 'Terms of Use'
                ? 'legal-hero-tab legal-hero-tab--active'
                : 'legal-hero-tab'
            }
            aria-current={current === 'Terms of Use' ? 'page' : undefined}
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </header>
  );
}

/** Shared layout for /privacy and /terms, in the restrained style of a large provider's policy
 * pages: a plain contents rail on the left with the current section marked, and a single
 * readable text column with a short "Key points" box, numbered sections and no decoration. */
export function LegalDocument({
  updated,
  highlights,
  sections,
  otherDocument,
}: {
  updated: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
  otherDocument: { href: string; label: string };
}) {
  return (
    <div className="legal-page">
      <div className="landing-container legal-layout">
        <aside className="legal-aside">
          <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
          <div className="legal-aside-links">
            <Link href={otherDocument.href}>{otherDocument.label}</Link>
            <Link href="/contact">Contact us</Link>
          </div>
        </aside>

        <article className="legal-article">
          <p className="legal-effective">
            Effective {updated}
            <span aria-hidden="true"> · </span>
            <LegalValue value={LEGAL.entityName} />
          </p>

          {LEGAL_DETAILS_COMPLETE ? null : (
            <p className="legal-draft-notice" role="note">
              <strong>Draft.</strong> Some business details below are placeholders and must be
              completed before this document is relied on.
            </p>
          )}

          <section className="legal-keypoints" aria-labelledby="legal-keypoints-title">
            <h2 id="legal-keypoints-title">Key points</h2>
            <ul>
              {highlights.map((item) => (
                <li key={item.title}>
                  <span className="legal-keypoints-icon">
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <strong>{item.title}.</strong> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="legal-section">
              <h2>
                <span className="legal-section-number">{index + 1}.</span>
                {section.title}
              </h2>
              <div className="legal-section-body">{section.body}</div>
            </section>
          ))}

          <footer className="legal-article-footer">
            <span>Last updated {updated}</span>
            <Link href={otherDocument.href}>{otherDocument.label}</Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
