"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function GoogleLoginButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleSignIn() {
    setError(null);
    setLoading(true);
    try {
      const result = await signIn("google", { 
        callbackUrl: "/",
        redirect: false,
      });
      
      if (result?.error) {
        if (result.error === "Configuration") {
          setError("Google OAuth is not configured. Please check your environment variables.");
        } else {
          setError("Failed to sign in with Google. Please try again.");
        }
      } else if (result?.ok) {
        // Redirect will happen automatically
        window.location.href = "/";
      }
    } catch (err) {
      setError("An error occurred. Please check your Google OAuth configuration.");
      console.error("Google sign-in error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleGoogleSignIn}
        disabled={loading}
      >
        {loading ? (
          "Signing in..."
        ) : (
          <>
            <svg
              className="mr-2 h-4 w-4"
              aria-hidden="true"
              focusable="false"
              data-prefix="fab"
              data-icon="google"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 488 512"
            >
              <path
                fill="currentColor"
                d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 52.6 94.3 256s164.2 203.4 253.5 187.2c54.1-5.4 92.8-40.1 108.9-75.2h-108.9V261.8h181.4z"
              />
            </svg>
            Continue with Google
          </>
        )}
      </Button>
      {error && (
        <p className="text-xs text-destructive text-center">
          {error}
        </p>
      )}
    </div>
  );
}
