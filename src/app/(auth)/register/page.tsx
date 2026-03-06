import { RegisterForm } from "@/features/auth/RegisterForm";
import Link from "next/link";

export const metadata = {
  title: "Register | NYFIO",
  description: "Create an account",
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-center">Create NYFIO Account</h1>
      <RegisterForm />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="underline font-medium">
          Login
        </Link>
      </p>
    </div>
  );
}