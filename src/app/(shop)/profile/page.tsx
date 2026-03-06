import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserProfile } from "@/features/profile/UserProfile";

export const metadata = {
  title: "Profile | NYFIO",
  description: "Your profile settings",
};

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">My Profile</h1>
        <p className="text-muted-foreground">Manage your account settings</p>
      </div>
      <UserProfile user={session.user} />
    </section>
  );
}
