import type { Metadata } from 'next';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { LandingFooter } from '@/components/landing/landing-footer';
import { LandingNav } from '@/components/landing/landing-nav';
import { LandingPageHero } from '@/components/landing/landing-page-hero';
import { LegalDocument, type LegalSection, LegalValue } from '@/components/legal/legal-document';
import { authOptions } from '@/lib/auth';
import { LEGAL, PRIVACY_POLICY_UPDATED } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo/site';

export const metadata: Metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy Policy | Clickforms',
  description:
    'How Clickforms collects, uses, stores and protects personal information, including information collected through forms on behalf of our customers.',
});

const SERVICE_PROVIDERS = [
  {
    name: 'Amazon Web Services',
    purpose: 'Hosting: application servers, database and file storage',
    location: 'Sydney, Australia',
  },
  {
    name: 'Cloudflare',
    purpose: 'Domain name, network security and secure connections',
    location: 'Global network, may route through other countries',
  },
  {
    name: 'Resend',
    purpose: 'Sending emails (sign-in codes, invitations, form links, notifications)',
    location: 'United States',
  },
  {
    name: 'MessageMedia',
    purpose: 'Sending SMS messages, where used',
    location: 'Australia, may process in other countries',
  },
  {
    name: 'Stripe',
    purpose: 'Processing subscription payments and invoices',
    location: 'Australia and other countries, including the United States',
  },
];

function sections(): LegalSection[] {
  const email = <LegalValue value={LEGAL.privacyEmail} />;
  return [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: (
        <>
          <p>
            Clickforms is operated by <LegalValue value={LEGAL.entityName} /> (ABN{' '}
            <LegalValue value={LEGAL.abn} />) (&ldquo;Clickforms&rdquo;, &ldquo;we&rdquo;,
            &ldquo;us&rdquo;). This policy explains how we handle personal information when you
            visit our website, use the Clickforms platform, or fill in a form built with it.
          </p>
          <p>
            We are bound by the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy
            Principles, and we handle personal information in line with them.
          </p>
        </>
      ),
    },
    {
      id: 'two-roles',
      title: 'Our customers’ forms and the people who fill them in',
      body: (
        <>
          <p>We handle personal information in two different capacities.</p>
          <h3>Information about our customers</h3>
          <p>
            When an organisation signs up, we collect details about the organisation and the people
            who use its account. We decide how that information is used, and this policy applies to
            it in full.
          </p>
          <h3>Information collected through our customers’ forms</h3>
          <p>
            Organisations use Clickforms to build their own forms (for example intake, consent or
            incident forms) and send them to their clients, staff, families or other people. The
            answers, signatures and files submitted through those forms belong to that organisation.
            It decides what to ask, why, who can see the responses and how long to keep them. We
            store and process that information on the organisation’s behalf and only to provide the
            service to it.
          </p>
          <p>
            If you filled in a form sent to you by an organisation, that organisation’s own privacy
            policy explains how it uses your information, and it is the best place to ask to see,
            correct or delete your answers. We will help it respond to your request.
          </p>
        </>
      ),
    },
    {
      id: 'what-we-collect',
      title: 'What we collect',
      body: (
        <>
          <h3>Account and organisation details</h3>
          <ul>
            <li>
              Your name, work email address, phone number and role, and your organisation’s name,
              address and ABN where provided.
            </li>
            <li>
              Sign-up details, such as which option best describes where your organisation is
              starting from.
            </li>
            <li>Your password, stored only as a one-way hash, never in a form we can read back.</li>
          </ul>
          <h3>Billing details</h3>
          <p>
            Payments are handled by Stripe. We receive your plan, billing contact, invoices and
            payment status, but we never receive or store full card numbers.
          </p>
          <h3>Form content and responses</h3>
          <p>
            The forms you build and the answers, signatures and files people submit through them,
            including any prefilled answers you send. Depending on the form, this can include
            sensitive information such as health or disability information, which the organisation
            that sent the form chooses to collect.
          </p>
          <h3>Technical and security information</h3>
          <ul>
            <li>The IP address a form was submitted from.</li>
            <li>
              An audit trail of actions in your account (for example who created, edited, published,
              exported or deleted something, and when).
            </li>
            <li>Sign-in activity, including failed attempts and two-step verification.</li>
            <li>
              Records of the emails and SMS messages we send, and whether they were delivered.
            </li>
            <li>
              Server logs used to keep the service running and secure. Passwords, security codes and
              keys are masked before anything is logged.
            </li>
          </ul>
          <h3>Cookies and browser storage</h3>
          <p>
            We use a cookie only to keep you signed in, and your browser’s storage to remember
            choices like list filters. We do not use advertising cookies or third-party analytics or
            tracking tools.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-use',
      title: 'How we use it',
      body: (
        <>
          <p>We use personal information to:</p>
          <ul>
            <li>create and run your account, and let your team sign in securely;</li>
            <li>deliver forms, collect responses and send the emails and messages you ask for;</li>
            <li>take payments and manage your subscription;</li>
            <li>
              keep the service secure, prevent misuse and investigate problems (for example using
              the audit trail and logs);
            </li>
            <li>respond to support requests and tell you about important changes; and</li>
            <li>meet our legal obligations.</li>
          </ul>
          <p>
            We do not sell personal information, and we do not use the content of our customers’
            forms or responses for marketing, advertising or training artificial intelligence.
          </p>
        </>
      ),
    },
    {
      id: 'sharing',
      title: 'Who we share it with',
      body: (
        <>
          <p>
            We share personal information only with service providers that help us run Clickforms,
            only as far as they need it, and under contracts that require them to protect it:
          </p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>What for</th>
                  <th>Where</th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_PROVIDERS.map((provider) => (
                  <tr key={provider.name}>
                    <td>{provider.name}</td>
                    <td>{provider.purpose}</td>
                    <td>{provider.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            We may also disclose information where the law requires it, for example to comply with a
            court order, or to protect someone’s safety.
          </p>
        </>
      ),
    },
    {
      id: 'overseas',
      title: 'Where your information is stored',
      body: (
        <>
          <p>
            Our database and uploaded files are hosted in Amazon Web Services’ Sydney region, in
            Australia. Some of the providers above process limited information outside Australia,
            mainly the United States: for example an email address and message content when we send
            an email, or billing details when Stripe processes a payment. We take reasonable steps
            to make sure those providers handle the information consistently with the Australian
            Privacy Principles.
          </p>
        </>
      ),
    },
    {
      id: 'security',
      title: 'How we protect it',
      body: (
        <>
          <ul>
            <li>All connections to Clickforms are encrypted in transit (HTTPS).</li>
            <li>
              Each organisation’s data is kept separate, with access controls enforced in the
              database as well as the application.
            </li>
            <li>
              Accounts are protected by hashed passwords and two-step verification by email, and
              sign-in sessions expire after 24 hours.
            </li>
            <li>Uploaded files are only available through short-lived, signed links.</li>
            <li>Actions on forms and responses are recorded in an audit trail.</li>
          </ul>
          <p>
            No system is completely secure. If a data breach is likely to cause serious harm, we
            will notify the people affected and the Office of the Australian Information
            Commissioner as required by the Notifiable Data Breaches scheme, and work with any
            affected customer organisation.
          </p>
        </>
      ),
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      body: (
        <>
          <p>
            We keep account information while your organisation’s account is open. Forms and
            responses are kept until your organisation deletes them or closes its account; each
            organisation is responsible for setting how long it keeps its own records. We keep
            security records, such as audit trails and logs, for as long as reasonably needed to
            protect the service and meet our legal obligations, then delete or de-identify them.
          </p>
        </>
      ),
    },
    {
      id: 'your-rights',
      title: 'Accessing and correcting your information',
      body: (
        <>
          <p>
            You can ask to see the personal information we hold about you, or ask us to correct it,
            by emailing {email}. You can update most account details yourself in your account
            settings. We will respond within 30 days. We may need to confirm your identity first,
            and in limited cases the law allows us to refuse; if so, we will explain why.
          </p>
          <p>
            For answers you gave on a form, please contact the organisation that sent you the form,
            as explained in section 2.
          </p>
        </>
      ),
    },
    {
      id: 'complaints',
      title: 'Complaints',
      body: (
        <>
          <p>
            If you have a concern about how we have handled your personal information, email {email}{' '}
            with the details. We will acknowledge it promptly and aim to resolve it within 30 days.
          </p>
          <p>
            If you are not satisfied with our response, you can contact the Office of the Australian
            Information Commissioner (OAIC) at{' '}
            <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
              oaic.gov.au
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: (
        <p>
          We may update this policy as Clickforms changes. The date at the top shows when it was
          last updated, and we will tell account holders about significant changes by email or in
          the app before they take effect.
        </p>
      ),
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: (
        <p>
          Privacy questions and requests: {email}
          <br />
          Post: <LegalValue value={LEGAL.postalAddress} />
          <br />
          You can also reach us through our <Link href="/contact">contact page</Link>.
        </p>
      ),
    },
  ];
}

export default async function PrivacyPage() {
  const session = await getServerSession(authOptions);
  return (
    <div className="landing">
      <LandingNav isAuthenticated={Boolean(session?.user)} />
      <LandingPageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How we collect, use and protect personal information, in plain language."
      />
      <LegalDocument
        updated={PRIVACY_POLICY_UPDATED}
        summary={
          <>
            <h2>The short version</h2>
            <ul>
              <li>
                Your data is hosted in Australia (Sydney). We never sell it, and we don’t use
                advertising or tracking tools.
              </li>
              <li>
                Answers submitted through a form belong to the organisation that sent the form. We
                store them for that organisation and only to run the service.
              </li>
              <li>
                You can ask to see or correct your information at any time:{' '}
                <LegalValue value={LEGAL.privacyEmail} />.
              </li>
            </ul>
          </>
        }
        sections={sections()}
      />
      <LandingFooter />
    </div>
  );
}
