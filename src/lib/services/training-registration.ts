import {
  EMAIL_REGEX,
  createMailTransporter,
  getMailConfig,
  sendMailWithTransporter,
} from "@/lib/mail";
import {
  getMasterclassDetails,
  getRegistrationOptions,
  getSiteConfig,
  getTrainingDetails,
} from "@/lib/data";
import {
  buildAdminTrainingEmail,
  buildUserTrainingConfirmationEmail,
} from "@/lib/email-templates/training";
import type { EnquiryType, TrainingRegistrationData } from "@/types/content";

// Accepts international or Indian mobile numbers (e.g. +91 9876543210, 9876543210)
const PHONE_ALLOWED_CHARS = /^[+\d][\d\s\-()]{6,22}$/;

function readStringField(payload: Record<string, unknown>, key: string): string {
  const value = payload[key];
  return typeof value === "string" ? value.trim() : "";
}

function readStringArray(payload: Record<string, unknown>, key: string): string[] {
  const value = payload[key];
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function isValidPhone(value: string, minDigits: number, maxDigits: number): boolean {
  if (!PHONE_ALLOWED_CHARS.test(value)) return false;
  const digitsOnly = value.replace(/\D/g, "");
  return digitsOnly.length >= minDigits && digitsOnly.length <= maxDigits;
}

function getSafeErrorDetails(error: unknown): { code?: string; message?: string } {
  const err = error as { code?: string; message?: string };
  return {
    code: err?.code,
    message: err?.message,
  };
}

export type ValidationResult =
  | { ok: true; data: TrainingRegistrationData }
  | { ok: false; status: number; message: string };

export async function validateTrainingRegistration(
  rawBody: unknown
): Promise<ValidationResult> {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return {
      ok: false,
      status: 400,
      message: "Invalid request payload.",
    };
  }

  const payload = rawBody as Record<string, unknown>;

  // Spam honeypot field must remain empty
  if (readStringField(payload, "website")) {
    return {
      ok: false,
      status: 400,
      message: "Unable to process submission.",
    };
  }

  const options = await getRegistrationOptions();
  const { limits } = options;

  const fullName = readStringField(payload, "fullName");
  const email = readStringField(payload, "email");
  const phone = readStringField(payload, "phone");
  const currentStatus = readStringField(payload, "currentStatus");
  const yearsOfExperience = readStringField(payload, "yearsOfExperience");
  const programmingLanguage = readStringField(payload, "programmingLanguage");
  const learningInterests = readStringArray(payload, "learningInterests");
  const enquiryType = readStringField(payload, "enquiryType");
  const additionalQuestions = readStringField(payload, "additionalQuestions");
  const consentGiven = payload.consentGiven === true;

  if (!fullName || !email || !phone || !currentStatus || !enquiryType) {
    return {
      ok: false,
      status: 400,
      message:
        "Please fill in all required fields (Full Name, Email, WhatsApp/Mobile Number, Current Status, and Enquiry Type).",
    };
  }

  if (!consentGiven) {
    return {
      ok: false,
      status: 400,
      message: "Please agree to the contact consent checkbox to continue.",
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      status: 400,
      message: "Please provide a valid email address.",
    };
  }

  if (!isValidPhone(phone, limits.minPhoneDigits, limits.maxPhoneDigits)) {
    return {
      ok: false,
      status: 400,
      message: `Please provide a valid WhatsApp / mobile number (${limits.minPhoneDigits}–${limits.maxPhoneDigits} digits).`,
    };
  }

  if (!options.currentStatusOptions.includes(currentStatus)) {
    return {
      ok: false,
      status: 400,
      message: "Please select a valid Current Status option.",
    };
  }

  if (!(options.enquiryTypes as readonly string[]).includes(enquiryType)) {
    return {
      ok: false,
      status: 400,
      message: "Please select a valid Enquiry Type.",
    };
  }

  if (yearsOfExperience && !options.experienceOptions.includes(yearsOfExperience)) {
    return {
      ok: false,
      status: 400,
      message: "Invalid Years of Experience option.",
    };
  }

  if (
    programmingLanguage &&
    !options.programmingLanguageOptions.includes(programmingLanguage)
  ) {
    return {
      ok: false,
      status: 400,
      message: "Invalid Primary Programming Language option.",
    };
  }

  if (
    fullName.length > limits.maxFullNameLength ||
    email.length > limits.maxEmailLength ||
    phone.length > limits.maxPhoneLength ||
    additionalQuestions.length > limits.maxQuestionsLength
  ) {
    return {
      ok: false,
      status: 400,
      message: "One or more fields exceed the allowed length.",
    };
  }

  const sanitizedInterests = learningInterests.filter((interest) =>
    options.learningInterestOptions.includes(interest)
  );

  return {
    ok: true,
    data: {
      fullName,
      email,
      phone,
      currentStatus,
      yearsOfExperience,
      programmingLanguage,
      learningInterests: sanitizedInterests,
      enquiryType: enquiryType as EnquiryType,
      additionalQuestions,
      consentGiven,
      submittedAt: new Date().toISOString(),
    },
  };
}

export interface RegistrationDeliveryResult {
  success: boolean;
  status: number;
  adminNotified: boolean;
  confirmationSent: boolean;
  message: string;
}

/**
 * Orchestrates email notifications for a validated registration/enquiry submission.
 * Future database persistence (e.g., saving the lead to PostgreSQL before sending mail)
 * can be added cleanly right here without touching the HTTP route handler or UI.
 */
export async function processTrainingRegistration(
  registration: TrainingRegistrationData
): Promise<RegistrationDeliveryResult> {
  const [siteConfig, training, masterclass] = await Promise.all([
    getSiteConfig(),
    getTrainingDetails(),
    getMasterclassDetails(),
  ]);
  const site = siteConfig.training;

  const mailConfigResult = getMailConfig();
  if (!mailConfigResult.ok) {
    console.error("[TRAINING SERVICE] Mail configuration error:", {
      missingVars: mailConfigResult.missingVars,
    });
    return {
      success: false,
      status: 500,
      adminNotified: false,
      confirmationSent: false,
      message: `Registration email service is currently unavailable. Please contact ${site.email} or ${site.phone} directly.`,
    };
  }

  const { config } = mailConfigResult;
  // Private override env var (TRAINING_TO_EMAIL) takes precedence over shared CONTACT_TO_EMAIL
  const trainingToEmailEnv = process.env.TRAINING_TO_EMAIL?.trim();
  const recipientEmail =
    trainingToEmailEnv && EMAIL_REGEX.test(trainingToEmailEnv)
      ? trainingToEmailEnv
      : config.contactToEmail;

  const emailContext = { site, training, masterclass };
  const adminEmail = buildAdminTrainingEmail(registration, emailContext);
  const userEmail = buildUserTrainingConfirmationEmail(registration, emailContext);
  const transporter = createMailTransporter(config);

  try {
    // Email 1: Admin notification
    try {
      await sendMailWithTransporter(transporter, config, {
        to: recipientEmail,
        replyTo: registration.email,
        subject: adminEmail.subject,
        text: adminEmail.text,
        html: adminEmail.html,
        fromName: `${site.brandTitle} — Training Portal`,
        label: "Training Admin Notification",
      });
    } catch (error) {
      console.error(
        "[TRAINING SERVICE] Admin notification delivery failed:",
        getSafeErrorDetails(error)
      );
      return {
        success: false,
        status: 500,
        adminNotified: false,
        confirmationSent: false,
        message: `We could not submit your request right now due to a server error. Please try again or reach out at ${site.email} / ${site.phone}.`,
      };
    }

    // Email 2: User confirmation (sent to the submitted email address)
    try {
      await sendMailWithTransporter(transporter, config, {
        to: registration.email,
        replyTo: recipientEmail,
        subject: userEmail.subject,
        text: userEmail.text,
        html: userEmail.html,
        fromName: `${site.brandTitle} — ${site.brandShortName}`,
        label: "Training User Confirmation",
      });
    } catch (error) {
      console.error(
        "[TRAINING SERVICE] Admin notified, but user confirmation delivery failed:",
        getSafeErrorDetails(error)
      );
      // Partial failure: report honestly without prompting duplicate resubmission
      return {
        success: true,
        status: 200,
        adminNotified: true,
        confirmationSent: false,
        message:
          "Your submission was received by our team, but we could not send a confirmation email to your inbox right now.",
      };
    }

    const isMasterclass =
      registration.enquiryType === "Register for FREE Masterclass";
    return {
      success: true,
      status: 200,
      adminNotified: true,
      confirmationSent: true,
      message: isMasterclass
        ? `Your registration for the ${masterclass.name} has been received! A confirmation email has been sent to your inbox.`
        : `Your enquiry for the ${training.completeProgram.shortName} has been received! A confirmation email has been sent to your inbox.`,
    };
  } finally {
    transporter.close();
  }
}
