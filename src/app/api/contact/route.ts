import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message, company, projectType } = body;

    // Simple backend validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields (name, email, message)." },
        { status: 400 }
      );
    }

    // Simulate database / mail server processing delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    console.log(`[API MOCK] New Contact Inquiry Received:`, {
      name,
      email,
      company: company || "N/A",
      projectType,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry saved and forward notifications queued.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal Server Error." },
      { status: 500 }
    );
  }
}
