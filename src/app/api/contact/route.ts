import { NextResponse } from "next/server";
import {
  EMAIL_REGEX,
  createMailTransporter,
  getMailConfig,
  sendMailWithTransporter,
} from "@/lib/mail";
import {
  buildAdminContactEmail,
  buildUserConfirmationEmail,
  type ContactInquiryData,
} from "@/lib/email-templates/contact";

export const runtime = "nodejs";

function readStringField(payload: Record<string, unknown>, key: string): string {
  const value = payload[key];
  return typeof value === "string" ? value.trim() : "";
}

function getSafeErrorDetails(error: unknown): { code?: string; message?: string } {
  const err = error as { code?: string; message?: string };
  return {
    code: err?.code,
    message: err?.message,
  };
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { success: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const payload = rawBody as Record<string, unknown>;
  const name = readStringField(payload, "name");
  const email = readStringField(payload, "email");
  const company = readStringField(payload, "company");
  const projectType = readStringField(payload, "projectType");
  const message = readStringField(payload, "message");

  // Validate required fields
  if (!name || !email || !message) {
    return NextResponse.json(
      { success: false, message: "Missing required fields (name, email, message)." },
      { status: 400 }
    );
  }

  // Validate email format
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { success: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  // Validate field lengths
  if (
    name.length > 120 ||
    email.length > 254 ||
    company.length > 160 ||
    projectType.length > 60 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { success: false, message: "One or more fields exceed the allowed length." },
      { status: 400 }
    );
  }

  // Validate SMTP environment configuration
  const mailConfigResult = getMailConfig();
  if (!mailConfigResult.ok) {
    console.error("[CONTACT API] Mail configuration error:", mailConfigResult.error);
    return NextResponse.json(
      { success: false, message: "Email service is not configured. Please try again later." },
      { status: 500 }
    );
  }

  const { config } = mailConfigResult;
  const inquiry: ContactInquiryData = {
    name,
    email,
    company,
    projectType,
    message,
    submittedAt: new Date().toISOString(),
  };

  const adminEmail = buildAdminContactEmail(inquiry);
  const userEmail = buildUserConfirmationEmail(inquiry);
  const transporter = createMailTransporter(config);

  try {
    // Email 1: Company/Admin Notification
    try {
      await sendMailWithTransporter(transporter, config, {
        to: config.contactToEmail,
        replyTo: inquiry.email,
        subject: adminEmail.subject,
        text: adminEmail.text,
        html: adminEmail.html,
        fromName: "ZuvoCloud Website",
        label: "Contact Admin Notification",
      });
    } catch (error) {
      console.error(
        "[CONTACT API] Failed to send admin notification email:",
        getSafeErrorDetails(error)
      );
      return NextResponse.json(
        {
          success: false,
          message: "Failed to send message. Please try again later.",
        },
        { status: 500 }
      );
    }

    // Email 2: User Confirmation Email (sent to the address entered in the form)
    try {
      await sendMailWithTransporter(transporter, config, {
        to: inquiry.email,
        replyTo: config.contactToEmail,
        subject: userEmail.subject,
        text: userEmail.text,
        html: userEmail.html,
        fromName: "ZuvoCloud Team",
        label: "Contact User Confirmation",
      });
    } catch (error) {
      console.error(
        "[CONTACT API] Admin notified, but failed to send user confirmation email:",
        getSafeErrorDetails(error)
      );
      // Return success to avoid prompting the user to re-submit and duplicate the admin email.
      return NextResponse.json(
        {
          success: true,
          adminNotified: true,
          confirmationSent: false,
          message:
            "Your inquiry was received, but we could not send a confirmation email to your address right now.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        adminNotified: true,
        confirmationSent: true,
        message: "Your message has been sent successfully.",
      },
      { status: 200 }
    );
  } finally {
    transporter.close();
  }
}
