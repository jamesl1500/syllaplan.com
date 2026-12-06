import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to Syllaplan to see your class calendars and tasks.",
  alternates: {
    canonical: "/login",
  },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <LoginForm />;
}
