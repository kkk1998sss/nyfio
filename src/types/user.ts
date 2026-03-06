export interface User {
  id: string;
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  image?: string | null;
  role?: "user" | "admin";
  emailVerified?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}
