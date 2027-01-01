import { z } from "zod";
import { Resend } from "resend";
import type { Lead } from "@/lib/db";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function row(label: string, value: string | null) {
  if (!value) return "";
  return `<tr><th style="padding:10px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #e5e7eb;color:#475569;width:140px">${escapeHtml(label)}</th><td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#000000">${escapeHtml(value)}</td></tr>`;
}

export type LeadAttachment = { filename: string; content: Buffer; contentType: string };

export async function sendLeadNotification(lead: Lead, attachment?: LeadAttachment, documentNote?: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const configuredRecipient = process.env.LEAD_NOTIFICATION_EMAIL?.trim() ?? "";
  const inbox = configuredRecipient.match(/<([^<>]+)>$/)?.[1]?.trim() ?? configuredRecipient;
  // Never route customer details to the Resend sandbox sender.
  const recipient = /@resend\.dev$/i.test(inbox) ? "shaikvakil360@gmail.com" : inbox;
  // Older deployments use a display name, a malformed sender or Resend's sandbox.
  const configured = process.env.RESEND_FROM_EMAIL?.trim() ?? "";
  const address = configured.match(/<([^<>]+)>$/)?.[1]?.trim() ?? configured;
  const sender = z.email().safeParse(address).success && /@gazettepublicationservices\.com$/i.test(address)
    ? address
    : "notifications@gazettepublicationservices.com";
  const from = `Gazette360 <${sender}>`;

  if (!apiKey || !z.email().safeParse(recipient).success) {
    console.warn("Lead email skipped: RESEND_API_KEY or LEAD_NOTIFICATION_EMAIL is not configured");
    return { sent: false, reason: "not-configured" as const };
  }

  const safeService = lead.service.replace(/[\r\n]+/g, " ").slice(0, 100);
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    attachments: attachment ? [attachment] : undefined,
    to: [recipient],
    replyTo: lead.email || undefined,
    subject: `New Gazette360 enquiry — ${safeService}`,
    html: `
      <!doctype html>
      <html lang="en">
        <body style="margin:0;background:#fffdf5;font-family:Arial,sans-serif;color:#111111">
          <div style="max-width:640px;margin:0 auto;padding:32px 16px">
            <div style="background:#000000;color:white;border-radius:14px 14px 0 0;padding:24px;border-bottom:4px solid #ffc400">
              <p style="margin:0 0 6px;color:#ffc400;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase">Gazette360 – Website Enquiry</p>
              <h1 style="margin:0;font-family:Georgia,serif;font-size:26px">A new customer would like to connect</h1>
            </div>
            <div style="background:white;border:1px solid #e5e5e5;border-top:0;border-radius:0 0 14px 14px;padding:24px">
              <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">
                ${row("Name", lead.name)}
                ${row("Phone", lead.phone)}
                ${row("Email", lead.email)}
                ${row("City", lead.city)}
                ${row("Service", lead.service)}
                ${row("Tracking Code", lead.tracking_code)}
                ${row("Message", lead.message)}
                ${row("Document", attachment?.filename ?? documentNote ?? null)}
                ${row("Lead ID", lead.id)}
              </table>
              <p style="margin:20px 0 0;color:#64748b;font-size:12px;line-height:1.6">This enquiry is also stored in the protected admin dashboard. Replying to this email will reply to the customer when they supplied an email address.</p>
            </div>
          </div>
        </body>
      </html>`,
  }, { idempotencyKey: `enquiry/${lead.id}` });

  if (error) throw new Error(`Resend error: ${error.message}`);
  return { sent: true, id: data?.id };
}
