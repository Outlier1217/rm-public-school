
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Gender } from "@/generated/prisma/client";


const MAX_BODY_SIZE = 16 * 1024;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const globalForRateLimit = globalThis as typeof globalThis & {
  admissionRateLimit?: Map<string, RateLimitEntry>;
};

const rateLimit =
  globalForRateLimit.admissionRateLimit ??
  (globalForRateLimit.admissionRateLimit = new Map());

const phoneSchema = z
  .string()
  .trim()
  .min(10)
  .max(25)
  .transform((value) => value.replace(/[\s()-]/g, ""))
  .transform((value) => {
    if (value.startsWith("+91")) return value.slice(3);
    if (value.startsWith("91") && value.length === 12) {
      return value.slice(2);
    }
    return value;
  })
  .refine(
    (value) => /^[6-9]\d{9}$/.test(value),
    "Enter a valid 10-digit Indian mobile number."
  );

const optionalPhoneSchema = z
  .string()
  .trim()
  .max(25)
  .optional()
  .default("")
  .transform((value) => {
    const cleaned = value.replace(/[\s()-]/g, "");
    if (!cleaned) return "";
    if (cleaned.startsWith("+91")) return cleaned.slice(3);
    if (cleaned.startsWith("91") && cleaned.length === 12) {
      return cleaned.slice(2);
    }
    return cleaned;
  })
  .refine(
    (value) => !value || /^[6-9]\d{9}$/.test(value),
    "Enter a valid alternate mobile number."
  );

const admissionSchema = z.object({
  studentFirstName: z.string().trim().min(2).max(100),
  studentMiddleName: z.string().trim().max(100).optional().default(""),
  studentLastName: z.string().trim().min(1).max(100),

  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),

  gender: z.enum([
    "MALE",
    "FEMALE",
    "OTHER",
    "PREFER_NOT_TO_SAY",
  ]).optional(),

  classApplyingFor: z.string().trim().min(1).max(30),
  academicYear: z.string().trim().min(4).max(20),
  previousSchool: z.string().trim().max(200).optional().default(""),

  fatherName: z.string().trim().min(2).max(150),
  motherName: z.string().trim().min(2).max(150),
  guardianPhone: phoneSchema,
  alternatePhone: optionalPhoneSchema,
  guardianEmail: z
    .string()
    .trim()
    .max(255)
    .email()
    .optional()
    .or(z.literal("")),

  address: z.string().trim().min(5).max(2000),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100).default("Haryana"),
  postalCode: z.string().trim().min(5).max(12),

  additionalMessage: z.string().trim().max(2000).optional().default(""),
});

function checkRateLimit(ip: string) {
  const now = Date.now();
  const existing = rateLimit.get(ip);

  if (!existing || now >= existing.resetAt) {
    rateLimit.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW,
    });
    return true;
  }

  if (existing.count >= MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Allow requests originating from this website only.
    const origin = request.headers.get("origin");

    if (!origin || new URL(origin).origin !== request.nextUrl.origin) {
      return NextResponse.json(
        { success: false, message: "Invalid request origin." },
        { status: 403 }
      );
    }

    // Basic request size protection.
    const contentLength = Number(request.headers.get("content-length") || 0);

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, message: "Submitted information is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, message: "Submitted information is too large." },
        { status: 413 }
      );
    }

    // Basic per-IP rate limiting.
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip =
      request.headers.get("x-real-ip") ||
      forwardedFor?.split(",")[0]?.trim() ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many attempts. Please try again after 15 minutes.",
        },
        {
          status: 429,
          headers: { "Retry-After": "900" },
        }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 }
      );
    }

    const parsed = admissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the submitted information.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const dob = new Date(`${data.dateOfBirth}T00:00:00.000Z`);

    if (
      Number.isNaN(dob.getTime()) ||
      dob.toISOString().slice(0, 10) !== data.dateOfBirth ||
      dob.getTime() >= Date.now()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid date of birth in the past.",
        },
        { status: 400 }
      );
    }

    const applicationNumber =
      `RMPS-${new Date().getFullYear()}-${crypto.randomUUID()
        .slice(0, 8)
        .toUpperCase()}`;

    const registration = await prisma.studentRegistration.create({
      data: {
        applicationNumber,
        studentFirstName: data.studentFirstName,
        studentMiddleName: data.studentMiddleName || null,
        studentLastName: data.studentLastName,
        dateOfBirth: dob,
        gender: data.gender ? (data.gender as Gender) : null,

        classApplyingFor: data.classApplyingFor,
        academicYear: data.academicYear,
        previousSchool: data.previousSchool || null,

        fatherName: data.fatherName,
        motherName: data.motherName,
        guardianPhone: data.guardianPhone,
        alternatePhone: data.alternatePhone || null,
        guardianEmail: data.guardianEmail || null,

        address: data.address,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,

        additionalMessage: data.additionalMessage || null,
      },
      select: {
        applicationNumber: true,
        createdAt: true,
        status: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Admission enquiry submitted successfully.",
        application: registration,
      },
      { status: 201 }
    );
  } catch {
    // Do not log submitted student or parent information.
    console.error("Admission submission failed.");

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your enquiry. Please try again later.",
      },
      { status: 500 }
    );
  }
}
