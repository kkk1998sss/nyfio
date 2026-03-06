"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneLoginSchema, type PhoneLoginInput } from "@/schemas/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function PhoneLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<PhoneLoginInput>({
    resolver: zodResolver(phoneLoginSchema),
  });

  async function onSendOTP(data: PhoneLoginInput) {
    setError(null);
    setLoading(true);
    try {
      // Send OTP via NextAuth phone provider
      const result = await signIn("phone", {
        phone: data.phone,
        redirect: false,
      });

      if (result?.error) {
        setError("Failed to send OTP. Please try again.");
      } else {
        setOtpSent(true);
      }
    } catch {
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function onVerifyOTP(data: PhoneLoginInput) {
    if (!data.otp) {
      setError("Please enter the OTP code");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const result = await signIn("phone", {
        phone: data.phone,
        otp: data.otp,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid OTP. Please try again.");
      } else {
        router.push("/");
        router.refresh();
      }
    } catch {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(otpSent ? onVerifyOTP : onSendOTP)}
      className="space-y-4"
    >
      {error && <p className="text-sm text-destructive">{error}</p>}
      <div>
        <label className="block text-sm font-medium mb-1">Phone Number</label>
        <Input
          type="tel"
          placeholder="+1234567890"
          {...register("phone")}
          disabled={otpSent}
        />
        {errors.phone && (
          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
        )}
      </div>
      {otpSent && (
        <div>
          <label className="block text-sm font-medium mb-1">
            Enter OTP Code
          </label>
          <Input
            type="text"
            placeholder="123456"
            maxLength={6}
            {...register("otp")}
          />
          {errors.otp && (
            <p className="text-sm text-destructive mt-1">{errors.otp.message}</p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            OTP sent to {getValues("phone")}
          </p>
        </div>
      )}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading
          ? "Processing..."
          : otpSent
          ? "Verify OTP"
          : "Send OTP"}
      </Button>
      {otpSent && (
        <Button
          type="button"
          variant="ghost"
          className="w-full"
          onClick={() => {
            setOtpSent(false);
            setError(null);
          }}
        >
          Change Phone Number
        </Button>
      )}
    </form>
  );
}
