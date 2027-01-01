import { Resend } from "resend";

type ContactPayload = {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  message?: unknown;
  // Honeypot tersembunyi: pengguna asli tidak akan pernah mengisinya.
  company?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { error: "Invalid request body.", code: "INVALID_BODY" },
      { status: 400 },
    );
  }

  // Bot yang mengisi field tersembunyi dianggap berhasil agar tidak belajar
  // bahwa field tersebut yang diperiksa.
  if (typeof payload.company === "string" && payload.company.trim() !== "") {
    return Response.json(
      { message: "Your message has been sent.", code: "SENT" },
      { status: 200 },
    );
  }

  const firstName = typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const lastName = typeof payload.lastName === "string" ? payload.lastName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    !firstName ||
    firstName.length > MAX_NAME_LENGTH ||
    lastName.length > MAX_NAME_LENGTH ||
    !emailPattern.test(email) ||
    email.length > MAX_EMAIL_LENGTH ||
    !message ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return Response.json(
      { error: "Please provide valid contact details.", code: "VALIDATION_ERROR" },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !contactEmail || !fromEmail) {
    return Response.json(
      { error: "Email service is not configured.", code: "EMAIL_NOT_CONFIGURED" },
      { status: 500 },
    );
  }

  const fullName = `${firstName}${lastName ? ` ${lastName}` : ""}`;
  const subject = `Portfolio contact from ${fullName}`;
  const text = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    "",
    message,
  ].join("\n");
  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; color: #1a1a1a;">
      <h2 style="margin: 0 0 16px;">Pesan baru dari formulir kontak portfolio</h2>
      <table style="border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr>
          <td style="padding: 4px 12px 4px 0; color: #666;">Nama</td>
          <td style="padding: 4px 0; font-weight: 600;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 4px 12px 4px 0; color: #666;">Email</td>
          <td style="padding: 4px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
      </table>
      <div style="border-top: 1px solid #e5e5e5; padding-top: 16px; white-space: pre-wrap; line-height: 1.6; font-size: 15px;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [contactEmail],
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Resend rejected the contact email:", error);
      return Response.json(
        { error: "Unable to send your message.", code: "EMAIL_SEND_FAILED" },
        { status: 502 },
      );
    }

    return Response.json(
      { message: "Your message has been sent.", code: "SENT" },
      { status: 200 },
    );
  } catch (err) {
    console.error("Unexpected error while sending contact email:", err);
    return Response.json(
      { error: "Unable to send your message.", code: "EMAIL_SEND_FAILED" },
      { status: 500 },
    );
  }
}
