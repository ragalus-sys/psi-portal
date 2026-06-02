import { Resend } from "resend";

export function createResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "your_resend_api_key") {
    return null;
  }
  return new Resend(apiKey);
}

export interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail({ to, subject, html, from }: SendEmailParams) {
  const resend = createResendClient();

  if (!resend) {
    console.log("[Email] Demo mode - email not sent:", { to, subject });
    return { success: true, demo: true };
  }

  const { data, error } = await resend.emails.send({
    from: from || "PSI PORTAL <noreply@psiportal.pl>",
    to: Array.isArray(to) ? to : [to],
    subject,
    html,
  });

  if (error) {
    console.error("[Email] Send error:", error);
    return { success: false, error: error.message };
  }

  return { success: true, id: data?.id };
}
