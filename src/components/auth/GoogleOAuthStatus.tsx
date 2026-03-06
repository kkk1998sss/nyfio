"use client";

import { useEffect, useState } from "react";

export function GoogleOAuthStatus() {
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    // Check if Google OAuth is configured
    // This is a client-side check - actual validation happens server-side
    setIsConfigured(
      !!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
      (typeof window !== "undefined" && 
       window.location.hostname === "localhost")
    );
  }, []);

  if (!isConfigured) {
    return (
      <div className="rounded-md bg-yellow-50 border border-yellow-200 p-3 mb-4">
        <p className="text-sm text-yellow-800">
          ⚠️ Google OAuth is not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your .env.local file.
          See <code className="bg-yellow-100 px-1 rounded">GOOGLE-OAUTH-SETUP.md</code> for instructions.
        </p>
      </div>
    );
  }

  return null;
}
