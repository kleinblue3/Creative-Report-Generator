import { Resend } from "resend";

// Initialize Resend with API key if available
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendOtpEmail(email: string, otp: string, orderId?: string): Promise<boolean> {
  const subject = `Your Verification Code: ${otp}`;
  const html = `
    <h1>Verification Code</h1>
    <p>Your code is: <strong>${otp}</strong></p>
    <p>This code will expire in 5 minutes.</p>
    ${orderId ? `<p>Order ID: ${orderId}</p>` : ""}
  `;

  if (!resend) {
    console.log("---------------------------------------------------");
    console.log(`[Mock Email] To: ${email}`);
    console.log(`[Mock Email] Subject: ${subject}`);
    console.log(`[Mock Email] Code: ${otp}`);
    console.log("---------------------------------------------------");
    return true; // Simulate success
  }

  try {
    const data = await resend.emails.send({
      from: "Business Test <onboarding@resend.dev>", // Default Resend testing domain
      to: email,
      subject,
      html,
    });
    console.log("Email sent:", data);
    return true;
  } catch (error) {
    console.error("Email sending failed:", error);
    return false;
  }
}
