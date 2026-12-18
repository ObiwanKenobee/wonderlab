import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SignupForm } from "@/components/shared/signup-form";

export const metadata: Metadata = { title: "Join WonderLab" };

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-[var(--gold)]" />
          <h1 className="mt-3 text-2xl font-bold tracking-tight">Join WonderLab</h1>
          <p className="mt-1 text-sm text-muted-foreground">Create your account to start exploring</p>
        </div>
        <SignupForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-[var(--forest)] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
