import { NextResponse } from "next/server";
import {
  processTrainingRegistration,
  validateTrainingRegistration,
} from "@/lib/services/training-registration";

export const runtime = "nodejs";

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

  const validation = await validateTrainingRegistration(rawBody);
  if (!validation.ok) {
    return NextResponse.json(
      { success: false, message: validation.message },
      { status: validation.status }
    );
  }

  const result = await processTrainingRegistration(validation.data);
  return NextResponse.json(
    {
      success: result.success,
      adminNotified: result.adminNotified,
      confirmationSent: result.confirmationSent,
      message: result.message,
    },
    { status: result.status }
  );
}
