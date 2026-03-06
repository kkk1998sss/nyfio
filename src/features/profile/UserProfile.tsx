"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";

interface UserProfileProps {
  user: {
    id: string;
    email?: string | null;
    name?: string | null;
    phone?: string | null;
    image?: string | null;
  };
}

export function UserProfile({ user }: UserProfileProps) {
  const { data: session } = useSession();
  const displayName = user.name || user.email || user.phone || "User";

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-lg border bg-card p-6">
        <h2 className="font-semibold mb-4">Account Information</h2>
        <div className="flex items-center gap-6 mb-6">
          <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-primary/20">
            {user.image ? (
              <Image
                src={user.image}
                alt={displayName}
                fill
                className="object-cover"
                sizes="80px"
              />
            ) : (
              <div className="h-full w-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-2xl">
                {displayName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <p className="text-lg font-semibold">{displayName}</p>
            {user.email && (
              <p className="text-sm text-muted-foreground">{user.email}</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <p className="text-sm text-foreground">{user.name || "Not set"}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <p className="text-sm text-foreground">{user.email || "Not set"}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <p className="text-sm text-foreground">{user.phone || "Not set"}</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="font-semibold mb-4">Account Settings</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Profile updates coming soon. For now, your profile is managed through your
          authentication provider (Google, etc.).
        </p>
      </div>
    </div>
  );
}
