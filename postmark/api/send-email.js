import nodemailer from "nodemailer";

const respond = (status, message, headers) =>
  Response.json({ message }, { status, headers });

async function sendEmail(request) {
  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get("content-type") ?? "",
    )
  ) {
    return respond(415, "Expected JSON");
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return respond(403, "Invalid origin");
  }

  const raw = await request.text();
  if (raw.length > 12000) return respond(413, "Message is too large");

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return respond(400, "Invalid JSON");
  }

  const field = (key) =>
    typeof data?.[key] === "string" ? data[key].trim() : "";
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const message = field("message");

  if (
    !name ||
    name.length > 100 ||
    !/^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 64 ||
    !message ||
    message.length > 5000
  ) {
    return respond(400, "Please check your contact details and message");
  }

  const { EMAIL_USER, EMAIL_PASS } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact email credentials are missing");
    return respond(503, "Email service unavailable");
  }

  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 9000,
    });

    await transport.sendMail({
      from: EMAIL_USER,
      to: EMAIL_USER,
      replyTo: email,
      subject: "New WarisCodes portfolio message",
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\n\n${message}`,
    });
    return respond(200, "Email sent successfully");
  } catch (error) {
    console.error("Contact email delivery failed", error.code ?? "UNKNOWN");
    return respond(502, "Failed to send email");
  }
}

export default {
  fetch(request) {
    return request.method === "POST"
      ? sendEmail(request)
      : respond(405, "Method not allowed", { Allow: "POST" });
  },
};
