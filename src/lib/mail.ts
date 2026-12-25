import nodemailer, { type Transporter } from "nodemailer";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export interface MailConfig {
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPass: string;
  fromEmail: string;
  contactToEmail: string;
}

export type MailConfigResult =
  | { ok: true; config: MailConfig }
  | { ok: false; error: string; missingVars?: string[] };

export function getMailConfig(): MailConfigResult {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPortRaw = process.env.SMTP_PORT?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS;
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.MAIL_FROM?.trim() || smtpUser;

  const missingVars: string[] = [];
  if (!smtpHost) missingVars.push("SMTP_HOST");
  if (!smtpPortRaw) missingVars.push("SMTP_PORT");
  if (!smtpUser) missingVars.push("SMTP_USER");
  if (!smtpPass) missingVars.push("SMTP_PASS");
  if (!contactToEmail) missingVars.push("CONTACT_TO_EMAIL");

  if (missingVars.length > 0) {
    return {
      ok: false,
      error: `Missing required environment variables: ${missingVars.join(", ")}`,
      missingVars,
    };
  }

  const smtpPort = Number(smtpPortRaw);
  if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
    return { ok: false, error: "Invalid SMTP_PORT value." };
  }

  if (!fromEmail || !EMAIL_REGEX.test(contactToEmail!) || !EMAIL_REGEX.test(fromEmail)) {
    return { ok: false, error: "Invalid sender or recipient email configuration." };
  }

  return {
    ok: true,
    config: {
      smtpHost: smtpHost!,
      smtpPort,
      smtpUser: smtpUser!,
      smtpPass: smtpPass!,
      fromEmail,
      contactToEmail: contactToEmail!,
    },
  };
}

export function createMailTransporter(config: MailConfig): Transporter {
  return nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: config.smtpPort === 465,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  });
}

export interface SendMailOptions {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  fromName?: string;
  label?: string;
}

export interface SendMailResult {
  messageId: string;
  accepted: string[];
  rejected: string[];
  response: string;
}

export async function sendMailWithTransporter(
  transporter: Transporter,
  config: MailConfig,
  options: SendMailOptions
): Promise<SendMailResult> {
  const fromDisplayName = sanitizeHeader(options.fromName || "ZuvoCloud Website");
  const info = await transporter.sendMail({
    from: `"${fromDisplayName}" <${config.fromEmail}>`,
    to: sanitizeHeader(options.to),
    replyTo: options.replyTo ? sanitizeHeader(options.replyTo) : undefined,
    subject: sanitizeHeader(options.subject),
    text: options.text,
    html: options.html,
  });

  const result: SendMailResult = {
    messageId: info.messageId ?? "",
    accepted: (info.accepted ?? []).map(String),
    rejected: (info.rejected ?? []).map(String),
    response: info.response ?? "",
  };

  console.log(`[MAIL] ${options.label || "Email"} sent result:`, {
    messageId: result.messageId,
    acceptedCount: result.accepted.length,
    rejectedCount: result.rejected.length,
    response: result.response,
  });

  if (result.rejected.length > 0 || result.accepted.length === 0) {
    throw new Error(`Email server rejected recipient for ${options.label || "email"}.`);
  }

  return result;
}

export async function sendMail(options: SendMailOptions): Promise<SendMailResult> {
  const configResult = getMailConfig();
  if (!configResult.ok) {
    throw new Error(configResult.error);
  }

  const transporter = createMailTransporter(configResult.config);
  try {
    return await sendMailWithTransporter(transporter, configResult.config, options);
  } finally {
    transporter.close();
  }
}
