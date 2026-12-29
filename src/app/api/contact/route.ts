import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Create rate limiter (3 requests per hour per IP)
const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(3, "1 h"),
});

const resend = new Resend(process.env.RESEND_API_KEY);

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10).max(500),
});

export async function POST(req: Request) {
      // Check rate limit
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";

  try {
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }
  } catch (error) {
    // Fail open: don't block submissions if the rate limiter backend is unreachable
    console.error("Rate limiter error:", error);
  }

  try {
    const body = await req.json();

    // Validate request body
    const validatedData = contactSchema.parse(body);

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // Use your verified domain later
      to: ["tnil1143@gmail.com"], // Your email where you receive messages
      replyTo: validatedData.email, // User's email for easy reply
      subject: `Portfolio Contact: ${validatedData.subject}`,
      // Plain text, so visitor input can't inject HTML into the email
      text: [
        `From: ${validatedData.name}`,
        `Email: ${validatedData.email}`,
        `Subject: ${validatedData.subject}`,
        "",
        validatedData.message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Email sent successfully", id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}