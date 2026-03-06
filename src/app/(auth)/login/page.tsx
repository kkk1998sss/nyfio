import { LoginForm } from "@/features/auth/LoginForm";
import Link from "next/link";

export const metadata = {
  title: "Login | NYFIO",
  description: "Sign in to your account",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-center">Login to NYFIO</h1>
      <LoginForm />
      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="underline font-medium">
          Register
        </Link>
      </p>
    </div>
  );
}
