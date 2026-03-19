import { Router, type IRouter, type Request, type Response } from "express";
import { z } from "zod";
import nodemailer from "nodemailer";
import { rateLimit } from "express-rate-limit";
import { db, contactSubmissionsTable } from "@workspace/db";

const MAILERLITE_GROUP_ID = "182333508877813690";

function toTitleCase(str: string): string {
  return str
    .toLowerCase()
    .split(" ")
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

async function getGeoFromIp(ip: string): Promise<{ city?: string; state?: string }> {
  const cleanIp = ip.replace(/^::ffff:/, "");
  if (cleanIp === "127.0.0.1" || cleanIp === "::1" || cleanIp.startsWith("192.168") || cleanIp.startsWith("10.")) {
    return {};
  }
  try {
    const res = await fetch(`https://ipapi.co/${cleanIp}/json/`, {
      headers: { "User-Agent": "residential-designs-site/1.0" },
    });
    if (!res.ok) return {};
    const data = await res.json() as { city?: string; region?: string; country_name?: string; error?: boolean };
    if (data.error) return {};
    return {
      city: data.city ?? data.country_name,
      state: data.region,
    };
  } catch {
    return {};
  }
}

async function addToMailerLite(data: {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  ip?: string;
}) {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) {
    console.log("[mailerlite] MAILERLITE_API_KEY not set — skipping subscriber add.");
    return;
  }

  const parts = toTitleCase(data.name.trim()).split(" ");
  const firstName = parts[0];
  const lastName = parts.slice(1).join(" ") || undefined;

  const geo = data.ip ? await getGeoFromIp(data.ip) : {};

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        email: data.email,
        fields: {
          name: firstName,
          last_name: lastName ?? "",
          phone: data.phone ?? "",
          company: "",
          city: geo.city ?? "",
          state: geo.state ?? "",
          comments: data.message ?? "",
        },
        groups: [MAILERLITE_GROUP_ID],
        status: "active",
      }),
    });

    if (res.ok) {
      const body = await res.json();
      console.log("[mailerlite] Subscriber added:", body?.data?.email ?? data.email, "| city:", geo.city, "| state:", geo.state);
    } else {
      const err = await res.text();
      console.error("[mailerlite] Failed to add subscriber:", res.status, err);
    }
  } catch (err) {
    console.error("[mailerlite] Request error:", err);
  }
}

const router: IRouter = Router();

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  projectType: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(1, "Message is required"),
  source: z.string().optional().default("contact-page"),
  _honey: z.string().optional(),
});

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, error: "Too many submissions. Please try again later or call us directly." },
  standardHeaders: true,
  legacyHeaders: false,
});

function createTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? 587);

  if (!host || !user || !pass) return null;

  return nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
}

async function sendNotificationEmail(data: {
  name: string;
  email: string;
  phone?: string;
  projectType?: string;
  location?: string;
  message: string;
  source?: string;
}) {
  const transport = createTransport();
  if (!transport) {
    console.log("[email] SMTP not configured — skipping email. Set SMTP_HOST, SMTP_USER, SMTP_PASS to enable.");
    return;
  }

  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER;
  const notifyTo = "houseplanseditor@gmail.com";

  const projectLabel = data.projectType ? `<strong>Project Type:</strong> ${data.projectType}<br>` : "";
  const locationLabel = data.location ? `<strong>Location:</strong> ${data.location}<br>` : "";
  const phoneLabel = data.phone ? `<strong>Phone:</strong> ${data.phone}<br>` : "";
  const sourceLabel = data.source ? `<strong>Source:</strong> ${data.source}<br>` : "";

  const html = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e0d8; border-radius: 8px;">
      <h2 style="color: #2d5a4a; margin-top: 0;">New Contact Form Submission</h2>
      <p style="color: #666; margin-bottom: 24px;">A new inquiry was submitted through the Residential Designs website.</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Name:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;">${data.name}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Email:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><a href="mailto:${data.email}">${data.email}</a></td></tr>
        ${data.phone ? `<tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Phone:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;">${data.phone}</td></tr>` : ""}
        ${data.projectType ? `<tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Project Type:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;">${data.projectType}</td></tr>` : ""}
        ${data.location ? `<tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Location:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;">${data.location}</td></tr>` : ""}
        ${data.source ? `<tr><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;"><strong>Form:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #f0ece4;">${data.source}</td></tr>` : ""}
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #f8f5f0; border-radius: 6px;">
        <strong>Message:</strong>
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${data.message}</p>
      </div>
      <p style="margin-top: 24px; font-size: 13px; color: #999;">Submitted ${new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })} CT</p>
    </div>
  `;

  try {
    await transport.sendMail({
      from,
      to: notifyTo,
      replyTo: data.email,
      subject: `New Inquiry from ${data.name} — Residential Designs`,
      html,
    });
    console.log(`[email] Notification sent to ${notifyTo}`);
  } catch (err) {
    console.error("[email] Failed to send notification:", err);
  }
}

router.post("/contact", limiter, async (req: Request, res: Response) => {
  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      success: false,
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, email, phone, projectType, location, message, source, _honey } = result.data;

  if (_honey) {
    res.json({ success: true, message: "Thank you!" });
    return;
  }

  try {
    await db.insert(contactSubmissionsTable).values({
      name,
      email,
      phone: phone ?? null,
      projectType: projectType ?? null,
      location: location ?? null,
      message,
      source: source ?? "contact-page",
    });
    console.log("[contact] Saved submission from:", name, email);
  } catch (err) {
    console.error("[contact] DB save failed:", err);
  }

  await sendNotificationEmail({ name, email, phone, projectType, location, message, source });

  const clientIp = (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ?? req.ip ?? "";
  await addToMailerLite({ name, email, phone, message, ip: clientIp });

  res.json({
    success: true,
    message: "Thank you for reaching out! Stephen will be in touch with you shortly.",
  });
});

export default router;
