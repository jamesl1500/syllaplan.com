"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useActionState } from "react";
import { signUp } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function SignupForm({ source = "" }: { source?: string }) {
  const [state, action, pending] = useActionState(signUp, undefined);

  return (
    <>
      <h1 className="font-serif text-2xl font-medium text-stone-900">
        Create your Syllaplan account
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Free for college, graduate, and professional students. Upload your first syllabus in about two minutes.
      </p>
      <form action={action} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="from" value={source} />
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-stone-700">
            Email
          </label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-stone-700">
            Password
          </label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
          <p className="mt-1 text-xs text-stone-500">At least 8 characters.</p>
        </div>
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Creating account..." : "Sign up"}
        </Button>
      </form>
      <ul className="mt-6 flex flex-col gap-1.5 text-xs text-stone-500">
        {[
          "No credit card required",
          "You review every date before it's saved",
          "Works with Google, Apple, and Outlook Calendar",
        ].map((t) => (
          <li key={t} className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-clay-500" />
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-stone-600">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-clay-600 hover:text-clay-700">
          Log in
        </Link>
      </p>
    </>
  );
}
