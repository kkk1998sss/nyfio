// Phone OTP storage (in production, use Redis or database)
const otpStore = new Map<string, { code: string; expiresAt: number }>();

// Generate random 6-digit OTP
function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendPhoneOTP(phone: string): Promise<void> {
  const code = generateOTP();
  const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

  otpStore.set(phone, { code, expiresAt });

  // In production, use Twilio or similar SMS service
  // For now, log the OTP (remove in production!)
  console.log(`[DEV] OTP for ${phone}: ${code}`);

  // TODO: Uncomment when Twilio is configured
  // const twilio = require("twilio");
  // const client = twilio(
  //   process.env.TWILIO_ACCOUNT_SID,
  //   process.env.TWILIO_AUTH_TOKEN
  // );
  // await client.messages.create({
  //   body: `Your NYFIO verification code is: ${code}`,
  //   from: process.env.TWILIO_PHONE_NUMBER,
  //   to: phone,
  // });
}

export async function verifyPhoneOTP(phone: string, otp: string): Promise<boolean> {
  const stored = otpStore.get(phone);
  if (!stored) return false;

  if (Date.now() > stored.expiresAt) {
    otpStore.delete(phone);
    return false;
  }

  if (stored.code !== otp) return false;

  otpStore.delete(phone);
  return true;
}
