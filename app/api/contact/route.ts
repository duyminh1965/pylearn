import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Adjust path to your prisma instance

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // 1. Strict Server-Side Validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json({ error: "Message must be at least 10 characters." }, { status: 400 });
    }

    if (message.length > 500) {
      return NextResponse.json({ error: "Message must be 500 characters or less." }, { status: 400 });
    }

    // 2. Store in Database
    await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject || "general",
        message: message.trim(),
        status: "unread",
      },
    });

    // Optional: Trigger an email notification here (e.g., using Resend)
    // await resend.emails.send({ ... })

    // 3. Success Response
    return NextResponse.json({ 
      success: true, 
      message: "Message saved successfully!" 
    }, { status: 200 });

  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." }, 
      { status: 500 }
    );
  }
}