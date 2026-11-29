import type { ReactNode } from 'react';
import { isPlaceholder, LEGAL_DETAILS_COMPLETE } from '@/lib/legal';
import './legal-document.css';

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** A value from src/lib/legal.ts. Unfilled placeholders are highlighted so they stand out. */
export function LegalValue({ value }: { value: string }) {
  return isPlaceholder(value) ? <mark className="legal-placeholder">{value}</mark> : value;
}

/** Shared layout for /privacy and /terms: a summary card, a sticky contents list and
 * numbered sections, readable on any screen. */
export function LegalDocument({
  updated,
  summary,
  sections,
}: {
  updated: string;
  summary: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="landing-container legal-layout">
      <aside className="legal-toc" aria-label="On this page">
        <p className="legal-toc-title">On this page</p>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </aside>

      <article className="legal-article">
        {LEGAL_DETAILS_COMPLETE ? null : (
          <p className="legal-draft-notice" role="note">
            Draft: some business details below are still placeholders and must be completed before
            this document is relied on.
          </p>
        )}
        <p className="legal-updated">Last updated {updated}</p>
        <div className="legal-summary">{summary}</div>
        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="legal-section">
            <h2>
              <span className="legal-section-number">{index + 1}.</span> {section.title}
            </h2>
            {section.body}
          </section>
        ))}
      </article>
    </div>
  );
}
