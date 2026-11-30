import type { Metadata } from 'next';
import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { LandingFooter } from '@/components/landing/landing-footer';
import { LandingNav } from '@/components/landing/landing-nav';
import {
  LegalDocument,
  LegalHero,
  type LegalSection,
  LegalValue,
} from '@/components/legal/legal-document';
import { authOptions } from '@/lib/auth';
import { LEGAL, TERMS_UPDATED } from '@/lib/legal';
import { pageMetadata } from '@/lib/seo/site';

export const metadata: Metadata = pageMetadata({
  path: '/terms',
  title: 'Terms of Use | Clickforms',
  description:
    'The terms that apply when your organisation uses Clickforms to build forms and collect responses.',
});

function sections(): LegalSection[] {
  return [
    {
      id: 'agreement',
      title: 'About these terms',
      body: (
        <>
          <p>
            These terms are an agreement between <LegalValue value={LEGAL.entityName} /> (ABN{' '}
            <LegalValue value={LEGAL.abn} />) (&ldquo;Clickforms&rdquo;, &ldquo;we&rdquo;) and the
            organisation that creates a Clickforms account (&ldquo;you&rdquo;). By creating an
            account or using Clickforms, you agree to them on behalf of your organisation, and you
            confirm you are authorised to do so.
          </p>
          <p>
            Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal
            information and forms part of these terms.
          </p>
        </>
      ),
    },
    {
      id: 'account',
      title: 'Your account',
      body: (
        <ul>
          <li>Give us accurate details and keep them up to date.</li>
          <li>
            Keep sign-in details secure and don’t share accounts. Each person should have their own
            login.
          </li>
          <li>
            You are responsible for what happens under your organisation’s account, including the
            people you invite and the access you give them.
          </li>
          <li>Tell us promptly if you think your account has been accessed without permission.</li>
        </ul>
      ),
    },
    {
      id: 'your-data',
      title: 'Your forms and responses',
      body: (
        <>
          <p>
            You own the forms you build and the responses collected through them. You give us
            permission to store, process and display that content only as needed to provide the
            service to you.
          </p>
          <p>
            When you collect information from people through Clickforms, you are responsible for:
          </p>
          <ul>
            <li>having a lawful reason to collect it, and only collecting what you need;</li>
            <li>
              telling people how you will use their information, including any privacy notice your
              obligations require, and getting consent where it is required;
            </li>
            <li>who in your organisation can see responses, and how long you keep them; and</li>
            <li>
              handling requests from people to access or correct the information you collected about
              them.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable use',
      body: (
        <>
          <p>You must not use Clickforms to:</p>
          <ul>
            <li>break the law or infringe anyone’s rights, including privacy rights;</li>
            <li>
              collect passwords, card numbers or similar credentials through forms, or impersonate
              another organisation (phishing);
            </li>
            <li>send spam or messages people haven’t agreed to receive;</li>
            <li>upload malicious code, or try to access other organisations’ data; or</li>
            <li>overload, probe or interfere with the service or its security.</li>
          </ul>
          <p>
            We may remove content or suspend access where we reasonably believe these rules have
            been broken, and we will tell you why unless the law or a security risk prevents it.
          </p>
        </>
      ),
    },
    {
      id: 'plans',
      title: 'Plans, billing and cancellation',
      body: (
        <>
          <p>
            The Free plan has no charge and includes the limits shown on our{' '}
            <Link href="/pricing">pricing page</Link>. Paid plans are billed in advance, monthly or
            yearly, in Australian dollars through Stripe, and renew automatically until cancelled.
          </p>
          <ul>
            <li>
              You can upgrade, downgrade or cancel from your organisation’s billing settings.
              Cancelling stops the next renewal; you keep paid features until the end of the current
              period.
            </li>
            <li>
              If a payment fails we will let you know, and may restrict paid features if it isn’t
              resolved.
            </li>
            <li>
              We may change prices for future billing periods, with at least 30 days’ notice to the
              account’s billing contact.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'service',
      title: 'The service',
      body: (
        <>
          <p>
            We work to keep Clickforms available, secure and reliable, but occasional interruptions
            for maintenance, updates or issues outside our control can happen. We may improve or
            change features over time, and will give reasonable notice before removing a feature you
            rely on.
          </p>
          <p>
            You can export your responses at any time. Keeping your own copies of records you are
            required to retain is your responsibility.
          </p>
        </>
      ),
    },
    {
      id: 'ending',
      title: 'Ending your account',
      body: (
        <p>
          You can ask us to close your account at any time. We may suspend or close an account that
          seriously or repeatedly breaches these terms, or that has an unpaid balance after notice.
          Before closing an account for any reason other than a serious breach, we will give you a
          reasonable opportunity to export your data. After closure, your data is deleted within a
          reasonable period, except where we must keep it by law.
        </p>
      ),
    },
    {
      id: 'liability',
      title: 'Responsibility and liability',
      body: (
        <>
          <p>
            Nothing in these terms excludes rights you have under the Australian Consumer Law that
            cannot be excluded. Where the law allows, our liability for a failure to provide the
            service is limited to supplying it again or paying the cost of having it supplied again.
          </p>
          <p>
            To the extent the law allows, we are not liable for indirect or consequential loss, and
            our total liability in any 12 months is limited to the fees you paid us in that period.
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      body: (
        <p>
          We may update these terms. The date at the top shows the latest version. For significant
          changes we will notify account holders by email or in the app at least 30 days before they
          take effect. Continuing to use Clickforms after that means you accept the updated terms.
        </p>
      ),
    },
    {
      id: 'law',
      title: 'Governing law and contact',
      body: (
        <p>
          These terms are governed by the laws of <LegalValue value={LEGAL.governingState} />,
          Australia. Questions about these terms: <LegalValue value={LEGAL.privacyEmail} />, or our{' '}
          <Link href="/contact">contact page</Link>.
        </p>
      ),
    },
  ];
}

export default async function TermsPage() {
  const session = await getServerSession(authOptions);
  return (
    <div className="landing">
      <LandingNav isAuthenticated={Boolean(session?.user)} />
      <LegalHero
        title="Terms of Use"
        lead="The agreement between your organisation and Clickforms."
        current="Terms of Use"
      />
      <LegalDocument
        updated={TERMS_UPDATED}
        highlights={[
          {
            icon: 'file',
            title: 'Your data is yours',
            text: 'Your forms and the responses you collect belong to your organisation.',
          },
          {
            icon: 'shield',
            title: 'Collect it responsibly',
            text: 'You decide what to ask and tell people how their information is used.',
          },
          {
            icon: 'card',
            title: 'Simple billing',
            text: 'Paid plans renew until cancelled, and you can export your data any time.',
          },
        ]}
        sections={sections()}
        otherDocument={{ href: '/privacy', label: 'Privacy Policy' }}
      />
      <LandingFooter />
    </div>
  );
}
