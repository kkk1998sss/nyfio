import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { verifyPhoneOTP, sendPhoneOTP } from "@/lib/phone-auth";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  trustHost: true,
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        });
        if (!user || !user.password) return null;
        const ok = await bcrypt.compare(
          credentials.password as string,
          user.password
        );
        if (!ok) return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          phone: user.phone,
          image: user.image,
        };
      },
    }),
    Credentials({
      id: "phone",
      name: "Phone",
      credentials: {
        phone: { label: "Phone", type: "text" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.phone) return null;
        if (credentials.otp) {
          const ok = await verifyPhoneOTP(
            credentials.phone as string,
            credentials.otp as string
          );
          if (!ok) return null;
          let user = await prisma.user.findUnique({
            where: { phone: credentials.phone as string },
          });
          if (!user) {
            user = await prisma.user.create({
              data: {
                phone: credentials.phone as string,
                name: null,
                email: null,
                emailVerified: null,
                image: null,
              },
            });
          }
          return {
            id: user.id,
            phone: user.phone,
            name: user.name,
            email: user.email,
            image: user.image,
          };
        }
        await sendPhoneOTP(credentials.phone as string);
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    jwt({ token, user, account, profile }) {
      if (user) {
        token.id = user.id;
        token.email = user.email ?? null;
        token.name = user.name ?? null;
        token.phone = (user as { phone?: string })?.phone ?? null;
        token.role = (user as { role?: string })?.role ?? "user";
        token.image = (user as { image?: string })?.image ?? null;
      }
      if (account && profile) {
        if ("picture" in profile && profile.picture)
          token.image = profile.picture as string;
        if ("email" in profile && profile.email)
          token.email = profile.email as string;
        if ("name" in profile && profile.name)
          token.name = profile.name as string;
        if (!token.id && user?.id) token.id = user.id;
        if (!token.id && token.sub) token.id = token.sub;
      }
      if (!token.id && token.sub) token.id = token.sub;
      return token;
    },
    session({ session, token }) {
      if (!session) return session;
      if (!session.user) {
        session.user = {} as typeof session.user;
        session.user.id = "";
        session.user.role = "user";
      }
      if (token) {
        session.user.id = (token.id as string) || (token.sub as string) || "";
        session.user.email = (token.email as string) ?? session.user.email ?? null;
        session.user.name = (token.name as string) ?? session.user.name ?? null;
        session.user.phone = (token.phone as string) ?? null;
        session.user.role = (token.role as string) ?? "user";
        session.user.image = (token.image as string) ?? session.user.image ?? null;
      }
      return session;
    },
    async signIn({ user, account, profile }) {
      // Persist Google profile (name, email, image) to User in DB on every Google sign-in
      if (account?.provider === "google" && user?.id && profile) {
        try {
          await prisma.user.update({
            where: { id: user.id },
            data: {
              name: ("name" in profile ? profile.name : null) ?? user.name ?? null,
              email: ("email" in profile ? profile.email : null) ?? user.email ?? null,
              image: ("picture" in profile ? profile.picture : null) ?? (user as { image?: string }).image ?? null,
              emailVerified: new Date(),
            },
          });
        } catch {
          // User may not exist yet; PrismaAdapter creates it, so ignore
        }
      }
      return true;
    },
  },
});
