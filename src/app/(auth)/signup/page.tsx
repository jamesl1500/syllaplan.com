import type { Metadata } from "next";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a free Syllaplan account and turn your first syllabus into a calendar.",
  alternates: {
    canonical: "/signup",
  },
};

const SOURCE_PATTERN = /^[a-z0-9-]{1,60}$/;

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  const { from } = await searchParams;
  const raw = Array.isArray(from) ? from[0] : from;
  const source = raw && SOURCE_PATTERN.test(raw) ? raw : "";
  return <SignupForm source={source} />;
}
