import 'server-only';

import type Stripe from 'stripe';
import { prisma } from '@/lib/db';
import { sendEmail } from '@/lib/email';
import { paymentReceiptEmail } from '@/lib/emails/templates';
import { log } from '@/lib/log';

function formatMoney(amountInCents: number, currency: string): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amountInCents / 100);
}

function formatDate(seconds: number): string {
  return new Date(seconds * 1000).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Australia/Sydney',
  });
}

/**
 * Emails a "Payment received" receipt for a paid Stripe invoice: the first payment when a
 * subscription starts and every renewal. Links to Stripe's own hosted receipt / tax invoice
 * and its PDF (those carry the official GST breakdown).
 *
 * We send it ourselves rather than relying on Stripe's automatic customer emails because Stripe
 * never sends those in test mode (staging), and they are a dashboard setting that is easy to
 * leave off. Called from the webhook once per invoice.paid event (the event is only processed
 * once), never throws, and skips $0 invoices (e.g. a fully discounted month).
 */
export async function sendPaymentReceipt(invoice: Stripe.Invoice): Promise<void> {
  try {
    if (!invoice.amount_paid || invoice.amount_paid <= 0) return;

    const customerId =
      typeof invoice.customer === 'string' ? invoice.customer : (invoice.customer?.id ?? null);
    const organization = customerId
      ? await prisma.organization.findUnique({
          where: { stripeCustomerId: customerId },
          select: { id: true, name: true, contactEmail: true },
        })
      : null;

    const to = invoice.customer_email ?? organization?.contactEmail ?? null;
    if (!to) {
      log.warn('billing.receipt_no_recipient', { invoiceId: invoice.id, customerId });
      return;
    }

    const line = invoice.lines?.data?.[0];
    const periodLabel =
      line?.period?.start && line?.period?.end
        ? `${formatDate(line.period.start)} to ${formatDate(line.period.end)}`
        : null;
    const paidAtSeconds = invoice.status_transitions?.paid_at ?? invoice.created;
    const base = (process.env.NEXTAUTH_URL ?? 'http://localhost:3000').replace(/\/$/, '');

    const rendered = paymentReceiptEmail({
      organizationName: organization?.name ?? invoice.customer_name ?? 'your organisation',
      amount: formatMoney(invoice.amount_paid, invoice.currency),
      paidAt: new Date(paidAtSeconds * 1000),
      invoiceNumber: invoice.number ?? null,
      description: line?.description ?? null,
      periodLabel,
      receiptUrl: invoice.hosted_invoice_url ?? null,
      pdfUrl: invoice.invoice_pdf ?? null,
      billingUrl: `${base}/forms/organisation?tab=billing`,
    });

    await sendEmail({
      to,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      kind: 'payment_receipt',
      organizationId: organization?.id ?? null,
    });
    log.info('billing.receipt_sent', {
      invoiceId: invoice.id,
      organizationId: organization?.id ?? null,
      amountPaid: invoice.amount_paid,
    });
  } catch (error) {
    log.error('billing.receipt_failed', { invoiceId: invoice.id, error });
  }
}
