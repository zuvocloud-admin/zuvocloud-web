import { escapeHtml } from "@/lib/mail";
import type { EmailTemplate } from "@/lib/email-templates/contact";
import type {
  MasterclassDetails,
  SiteConfig,
  TrainingDetails,
  TrainingRegistrationData,
} from "@/types/content";

export interface TrainingEmailContext {
  site: SiteConfig["training"];
  training: TrainingDetails;
  masterclass: MasterclassDetails;
}

function buildDetailsRows(
  rows: Array<{ label: string; value: string; isEmail?: boolean }>
): string {
  return rows
    .map(
      ({ label, value, isEmail }) => `
        <tr>
          <td style="padding: 9px 12px; font-weight: bold; border-bottom: 1px solid #e4e4e7; width: 210px; vertical-align: top; color: #27272a;">${escapeHtml(label)}</td>
          <td style="padding: 9px 12px; border-bottom: 1px solid #e4e4e7; color: #18181b;">${
            isEmail
              ? `<a href="mailto:${escapeHtml(value)}" style="color: #059669; text-decoration: none;">${escapeHtml(value)}</a>`
              : escapeHtml(value)
          }</td>
        </tr>`
    )
    .join("");
}

function formatReadableTimestamp(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return isoTimestamp;
  return date.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }) + " IST";
}

export function buildAdminTrainingEmail(
  data: TrainingRegistrationData,
  context: TrainingEmailContext
): EmailTemplate {
  const { site, training, masterclass } = context;
  const isMasterclass = data.enquiryType === "Register for FREE Masterclass";

  const interestsDisplay =
    data.learningInterests.length > 0
      ? data.learningInterests.join(", ")
      : "Not specified";
  const experienceDisplay = data.yearsOfExperience || "Not specified";
  const languageDisplay = data.programmingLanguage || "Not specified";
  const questionsDisplay = data.additionalQuestions || "None provided";
  const submittedDisplay = formatReadableTimestamp(data.submittedAt);

  const subjectPrefix = isMasterclass
    ? `New ${masterclass.name} Registration`
    : `New ${training.completeProgram.shortName} Enquiry`;

  const text = [
    `${subjectPrefix}`,
    `Program Brand: ${site.brandTitle} — ${site.brandSubtitle}`,
    "--------------------------------------------------------------",
    `Enquiry Type: ${data.enquiryType}`,
    `Full Name: ${data.fullName}`,
    `Email Address: ${data.email}`,
    `WhatsApp / Mobile: ${data.phone}`,
    `Current Status: ${data.currentStatus}`,
    `Years of Experience: ${experienceDisplay}`,
    `Primary Programming Language: ${languageDisplay}`,
    `Learning Interests: ${interestsDisplay}`,
    `Contact Consent: ${data.consentGiven ? "Agreed" : "No"}`,
    `Submitted At: ${submittedDisplay} (${data.submittedAt})`,
    "",
    "Additional Questions:",
    questionsDisplay,
  ].join("\n");

  const detailsHtml = buildDetailsRows([
    { label: "Enquiry Type", value: data.enquiryType },
    { label: "Full Name", value: data.fullName },
    { label: "Email Address", value: data.email, isEmail: true },
    { label: "WhatsApp / Mobile", value: data.phone },
    { label: "Current Status", value: data.currentStatus },
    { label: "Years of Experience", value: experienceDisplay },
    { label: "Primary Language", value: languageDisplay },
    { label: "Learning Interests", value: interestsDisplay },
    { label: "Contact Consent", value: data.consentGiven ? "Agreed" : "No" },
    { label: "Submitted At", value: submittedDisplay },
  ]);

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #18181b; max-width: 640px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 10px; overflow: hidden;">
      <div style="background-color: #064e3b; color: #ffffff; padding: 18px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #6ee7b7;">${escapeHtml(site.brandSubtitle)}</p>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">${escapeHtml(subjectPrefix)}</h2>
      </div>
      <div style="padding: 20px 24px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          ${detailsHtml}
        </table>
        <h3 style="margin: 0 0 8px; font-size: 14px; color: #27272a; text-transform: uppercase; letter-spacing: 0.04em;">Additional Questions</h3>
        <div style="padding: 12px 16px; background-color: #f4f4f5; border-radius: 6px; font-size: 14px; white-space: pre-wrap; color: #18181b;">${escapeHtml(questionsDisplay)}</div>
      </div>
    </div>
  `;

  return {
    subject: `${subjectPrefix}: ${data.fullName}`,
    text,
    html,
  };
}

export function buildUserTrainingConfirmationEmail(
  data: TrainingRegistrationData,
  context: TrainingEmailContext
): EmailTemplate {
  const { site, training, masterclass } = context;
  const program = training.completeProgram;
  const isMasterclass = data.enquiryType === "Register for FREE Masterclass";

  const subject = isMasterclass
    ? `Registration Received — ${masterclass.name}`
    : `Enquiry Received — ${program.shortName}`;

  const heading = isMasterclass
    ? `Thank you for registering for the ${masterclass.name}!`
    : `Thank you for your interest in the ${program.shortName}!`;

  const introParagraph = isMasterclass
    ? `We have received your registration for the ${masterclass.name}. Schedule details and Google Meet joining links will be shared with you separately via email, phone, or WhatsApp.`
    : `We have received your enquiry for the ${program.name} program. Our team will contact you shortly via email, phone, or WhatsApp with complete details, upcoming batch schedule, and next steps.`;

  const programInfoRows = isMasterclass
    ? [
        { label: "Session", value: masterclass.name },
        { label: "Format", value: masterclass.format },
        { label: "Platform", value: masterclass.platform },
        { label: "Duration", value: masterclass.duration },
        { label: masterclass.feeLabel, value: masterclass.feeText },
        { label: "Date", value: masterclass.dateText },
        { label: "Time", value: masterclass.timeText },
      ]
    : [
        { label: "Program", value: program.name },
        { label: "Duration", value: program.duration },
        { label: "Format", value: program.format },
        { label: "Total Sessions", value: program.totalSessions },
        { label: "Mode", value: program.mode },
        { label: program.feeLabel, value: program.fee },
      ];

  const text = [
    `Hello ${data.fullName},`,
    "",
    heading,
    "",
    introParagraph,
    "",
    isMasterclass ? "Masterclass Details:" : "Program Overview:",
    ...programInfoRows.map((row) => `- ${row.label}: ${row.value}`),
    "",
    isMasterclass
      ? "Joining details and schedule will be shared separately before the session starts."
      : program.feeNote,
    "",
    `If you have any questions, feel free to contact ${site.email} or ${site.phone} (${site.location}).`,
    "",
    "Best Regards,",
    site.brandTitle,
    site.brandSubtitle,
  ].join("\n");

  const infoTableHtml = buildDetailsRows(programInfoRows);

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #18181b; max-width: 640px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 10px; overflow: hidden; line-height: 1.6;">
      <div style="background-color: #064e3b; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #6ee7b7;">${escapeHtml(site.brandSubtitle)}</p>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">${escapeHtml(
          isMasterclass ? "Registration Confirmed" : "Enquiry Received"
        )}</h2>
      </div>
      <div style="padding: 24px;">
        <p style="margin-top: 0;">Hello ${escapeHtml(data.fullName)},</p>
        <p><strong>${escapeHtml(heading)}</strong></p>
        <p>${escapeHtml(introParagraph)}</p>

        <h3 style="margin: 22px 0 8px; font-size: 14px; color: #059669; text-transform: uppercase; letter-spacing: 0.04em;">
          ${escapeHtml(isMasterclass ? "Masterclass Details" : "Program Overview")}
        </h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
          ${infoTableHtml}
        </table>

        <p style="font-size: 13px; color: #52525b; background-color: #f4f4f5; padding: 12px 14px; border-radius: 6px;">
          ${escapeHtml(
            isMasterclass
              ? "Please note: joining details and final session timings will be shared separately."
              : program.feeNote
          )}
        </p>

        <p style="font-size: 14px; color: #3f3f46; margin-top: 18px;">
          If you have any questions, reach out at
          <a href="mailto:${escapeHtml(site.email)}" style="color: #059669;">${escapeHtml(site.email)}</a>
          or <strong>${escapeHtml(site.phone)}</strong>.
        </p>

        <p style="margin-top: 22px; margin-bottom: 0;">
          Best Regards,<br />
          <strong>${escapeHtml(site.brandTitle)}</strong><br />
          <span style="font-size: 13px; color: #52525b;">${escapeHtml(site.brandSubtitle)} • ${escapeHtml(site.location)}</span>
        </p>
      </div>
    </div>
  `;

  return { subject, text, html };
}
