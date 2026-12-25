import { escapeHtml } from "@/lib/mail";

export interface ContactInquiryData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  message: string;
  submittedAt: string;
}

export interface EmailTemplate {
  subject: string;
  text: string;
  html: string;
}

const PROJECT_TYPE_LABELS: Record<string, string> = {
  saas: "Custom SaaS Application",
  cloud: "Cloud Architecture & Infra",
  ai: "AI/ML Models & Agents",
  api: "High-Performance APIs",
  consulting: "Technical Consultation",
};

export function getProjectTypeLabel(projectType: string): string {
  return PROJECT_TYPE_LABELS[projectType] ?? (projectType || "Not specified");
}

function buildDetailsTableHtml(rows: Array<{ label: string; value: string; isEmail?: boolean }>): string {
  return rows
    .map(
      ({ label, value, isEmail }) => `
        <tr>
          <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #e4e4e7; width: 150px;">${escapeHtml(label)}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e4e4e7;">${
            isEmail
              ? `<a href="mailto:${escapeHtml(value)}" style="color: #059669;">${escapeHtml(value)}</a>`
              : escapeHtml(value)
          }</td>
        </tr>`
    )
    .join("");
}

export function buildAdminContactEmail(data: ContactInquiryData): EmailTemplate {
  const companyDisplay = data.company || "N/A";
  const projectTypeLabel = getProjectTypeLabel(data.projectType);

  const text = [
    "New Contact Us Inquiry Received - ZuvoCloud",
    "-------------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${companyDisplay}`,
    `Project Type: ${projectTypeLabel}`,
    `Submitted At: ${data.submittedAt}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const detailsHtml = buildDetailsTableHtml([
    { label: "User Name", value: data.name },
    { label: "User Email", value: data.email, isEmail: true },
    { label: "Company Name", value: companyDisplay },
    { label: "Project Type", value: projectTypeLabel },
    { label: "Submission Date/Time", value: data.submittedAt },
  ]);

  const html = `
    <div style="font-family: Arial, sans-serif; color: #18181b; max-width: 600px; margin: 0 auto;">
      <h2 style="margin-bottom: 16px; color: #059669;">New Contact Us Inquiry Received</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        ${detailsHtml}
      </table>
      <h3 style="margin-bottom: 8px; font-size: 15px;">Message</h3>
      <div style="padding: 12px 16px; background-color: #f4f4f5; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  `;

  return {
    subject: "New Contact Us Inquiry Received",
    text,
    html,
  };
}

export function buildUserConfirmationEmail(data: ContactInquiryData): EmailTemplate {
  const companyDisplay = data.company || "N/A";
  const projectTypeLabel = getProjectTypeLabel(data.projectType);

  const text = [
    `Hello ${data.name},`,
    "",
    "Thank you for contacting ZuvoCloud!",
    "",
    "We have successfully received your inquiry. Our team will review your message and get back to you as soon as possible.",
    "",
    "Here are your submitted details:",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${companyDisplay}`,
    `Project Type: ${projectTypeLabel}`,
    `Message: ${data.message}`,
    "",
    "Thank you for your interest in ZuvoCloud.",
    "",
    "Best Regards,",
    "ZuvoCloud Team",
  ].join("\n");

  const detailsHtml = buildDetailsTableHtml([
    { label: "Name", value: data.name },
    { label: "Email", value: data.email, isEmail: true },
    { label: "Company", value: companyDisplay },
    { label: "Project Type", value: projectTypeLabel },
  ]);

  const html = `
    <div style="font-family: Arial, sans-serif; color: #18181b; max-width: 600px; margin: 0 auto; line-height: 1.6;">
      <p>Hello ${escapeHtml(data.name)},</p>
      <p>Thank you for contacting ZuvoCloud!</p>
      <p>We have successfully received your inquiry. Our team will review your message and get back to you as soon as possible.</p>
      <h3 style="margin: 20px 0 8px; font-size: 15px; color: #059669;">Here are your submitted details:</h3>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        ${detailsHtml}
      </table>
      <p style="margin-bottom: 6px; font-weight: bold;">Message:</p>
      <div style="padding: 12px 16px; background-color: #f4f4f5; border-radius: 6px; white-space: pre-wrap; margin-bottom: 20px;">${escapeHtml(data.message)}</div>
      <p>Thank you for your interest in ZuvoCloud.</p>
      <p style="margin-top: 20px;">
        Best Regards,<br />
        <strong>ZuvoCloud Team</strong>
      </p>
    </div>
  `;

  return {
    subject: "We Have Received Your Inquiry - ZuvoCloud",
    text,
    html,
  };
}
