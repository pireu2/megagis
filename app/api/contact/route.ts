import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, number[]>();

const ALLOWED_SERVICES: Record<string, string> = {
  cadastru: "Cadastru Sistematic (PNCCF)",
  topografie: "Topografie & Geodezie",
  gis: "GIS & Cartografie Digitală",
  rsv: "Registrul Spațiilor Verzi (RSV)",
  consultanta: "Consultanță Tehnică & Urbanism",
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const MAX_BODY_BYTES = 16384;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of rateLimitMap.entries()) {
    const recent = timestamps.filter((ts) => ts > cutoff);
    if (recent.length === 0) {
      rateLimitMap.delete(key);
    } else {
      rateLimitMap.set(key, recent);
    }
  }

  const hits = rateLimitMap.get(ip) ?? [];
  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  hits.push(now);
  rateLimitMap.set(ip, hits);
  return false;
}

function getAllowedHostnames(): Set<string> {
  const allowed = new Set<string>([
    "megagis.ro",
    "www.megagis.ro",
    "localhost",
    "127.0.0.1",
  ]);
  const envUrls = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ];
  for (const raw of envUrls) {
    if (!raw) continue;
    const normalized = raw.replace(/^https?:\/\//, "").split("/")[0]?.trim();
    if (normalized) {
      allowed.add(normalized);
    }
  }
  return allowed;
}

function isAllowedOrigin(request: Request): boolean {
  const sourceHeader =
    request.headers.get("origin") || request.headers.get("referer");
  if (!sourceHeader) return false;

  try {
    const { hostname } = new URL(sourceHeader);
    return getAllowedHostnames().has(hostname);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { error: "Origine neautorizată." },
        { status: 403 }
      );
    }

    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Prea multe cereri. Te rugăm să încerci din nou peste câteva minute." },
        { status: 429 }
      );
    }

    const contentLength = request.headers.get("content-length");
    if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Cererea depășește dimensiunea maximă permisă." },
        { status: 413 }
      );
    }

    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Cerere invalidă." },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;

    // Honeypot check: silently succeed for bots without sending email
    if (typeof payload.website === "string" && payload.website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const fullName = typeof payload.fullName === "string" ? payload.fullName.trim() : "";
    const organization = typeof payload.organization === "string" ? payload.organization.trim() : "";
    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
    const service = typeof payload.service === "string" ? payload.service.trim() : "";
    const message = typeof payload.message === "string" ? payload.message.trim() : "";

    if (!fullName || !email || !phone || !service || !message) {
      return NextResponse.json(
        { error: "Toate câmpurile sunt obligatorii." },
        { status: 400 }
      );
    }

    if (
      fullName.length > 120 ||
      organization.length > 150 ||
      email.length > 254 ||
      phone.length > 40 ||
      message.length > 4000
    ) {
      return NextResponse.json(
        { error: "Datele introduse depășesc lungimea maximă permisă." },
        { status: 400 }
      );
    }

    if (
      /[\r\n]/.test(fullName) ||
      /[\r\n]/.test(email) ||
      /[\r\n]/.test(service) ||
      !EMAIL_REGEX.test(email)
    ) {
      return NextResponse.json(
        { error: "Adresa de email sau datele de contact nu sunt valide." },
        { status: 400 }
      );
    }

    const serviceLabel = ALLOWED_SERVICES[service];
    if (!serviceLabel) {
      return NextResponse.json(
        { error: "Serviciul selectat nu este valid." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST?.trim();
    const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT.trim(), 10) : 465;
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();
    const receiver = process.env.CONTACT_RECEIVER_EMAIL?.trim();

    if (!host || !user || !pass || !receiver) {
      console.error("Missing SMTP configuration in environment variables.");
      return NextResponse.json(
        { error: "Configurația de email este incompletă pe server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    const safeFullName = escapeHtml(fullName);
    const safeOrganization = escapeHtml(organization);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeServiceLabel = escapeHtml(serviceLabel);
    const safeMessage = escapeHtml(message);

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #0f172a; color: #ffffff; padding: 20px; text-align: left;">
          <h2 style="margin: 0; font-size: 20px;">Solicitare Nouă Contact - Megagis.ro</h2>
        </div>
        <div style="padding: 24px; background-color: #ffffff;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 140px; color: #64748b;">Nume Complet:</td>
              <td style="padding: 8px 0; color: #0f172a;">${safeFullName}</td>
            </tr>
            ${
              safeOrganization
                ? `<tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">Organizație:</td>
              <td style="padding: 8px 0; color: #0f172a;">${safeOrganization}</td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">Email:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="mailto:${safeEmail}" style="color: #2563eb;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">Telefon:</td>
              <td style="padding: 8px 0; color: #0f172a;"><a href="tel:${safePhone}" style="color: #0f172a;">${safePhone}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #64748b;">Serviciu Solicitat:</td>
              <td style="padding: 8px 0; color: #0f172a;"><strong>${safeServiceLabel}</strong></td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-weight: bold; margin-bottom: 8px; color: #64748b;">Mesaj / Detalii Proiect:</p>
          <div style="background-color: #f8fafc; padding: 16px; border-radius: 6px; border: 1px solid #f1f5f9; white-space: pre-wrap; font-size: 14px; color: #1e293b;">${safeMessage}</div>
        </div>
        <div style="background-color: #f8fafc; padding: 12px 24px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
          Mesaj generat automat prin formularul de contact megagis.ro
        </div>
      </div>
    `;

    const cleanSubject = `[Formular Web] ${serviceLabel} - ${fullName}`.replace(/[\r\n]+/g, " ");

    await transporter.sendMail({
      from: `"Formular Contact Megagis" <${user}>`,
      to: receiver,
      replyTo: email,
      subject: cleanSubject,
      html: htmlContent,
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Error sending contact email:", error);
    return NextResponse.json(
      { error: "Eroare la trimiterea mesajului. Te rugăm să încerci din nou." },
      { status: 500 }
    );
  }
}
