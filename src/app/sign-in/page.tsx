"use client";

import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SignInPage() {
  const { isLoaded, signIn } = useSignIn();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    if (!isLoaded) return;

    try {
      await signIn.authenticateWithRedirect({
        strategy: "oauth_google",
        redirectUrl: "/sso-callback",
        redirectUrlComplete: "/",
      });
    } catch (err: unknown) {
      console.error("Error:", err);
    }
  };

  const handleEmailContinue = async (e: FormEvent) => {
    e.preventDefault();
    if (!isLoaded || !email || !signIn) return;

    setIsLoading(true);
    try {
      // Create sign-in attempt with email
      const result = await signIn.create({
        identifier: email,
      });

      if (!result.supportedFirstFactors) {
        throw new Error("No supported first factors found");
      }

      // Send email magic link
      const emailFactor = result.supportedFirstFactors.find(
        (f) => f.strategy === "email_link"
      );

      if (!emailFactor || !('emailAddressId' in emailFactor)) {
        throw new Error("Email address ID not found");
      }

      await result.prepareFirstFactor({
        strategy: "email_link",
        emailAddressId: emailFactor.emailAddressId as string,
        redirectUrl: `${window.location.origin}/sso-callback`,
      });

      // Redirect to verification page or show message
      router.push(`/verify-email?email=${encodeURIComponent(email)}`);
    } catch (err: unknown) {
      console.error("Error:", err);
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-background border-b border-secondary z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo.svg"
                alt="Converso"
                width={40}
                height={40}
              />
            </Link>
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-sm font-medium text-muted-foreground hover:text-primary"
              >
                Home
              </Link>
              <Link
                href="/companions"
                className="text-sm font-medium text-muted-foreground hover:text-primary"
              >
                Learning Companions
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Sign In Card */}
      <div className="w-full max-w-md">
        <div className="bg-background rounded-3xl border-2 border-secondary p-8 shadow-sm">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/images/logo.svg"
              alt="Converso"
              width={48}
              height={48}
            />
          </div>

          {/* Heading */}
          <h1 className="text-2xl font-bold text-center text-foreground mb-2">
            Sign in to Converso
          </h1>
          <p className="text-center text-sm text-muted-foreground mb-8">
            Welcome back! Please Sign in to continue
          </p>

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors mb-6"
          >
            <svg width="18" height="18" viewBox="0 0 18 18">
              <path
                fill="#4285F4"
                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
              />
              <path
                fill="#34A853"
                d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"
              />
              <path
                fill="#FBBC05"
                d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"
              />
              <path
                fill="#EA4335"
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
              />
            </svg>
            <span className="text-sm font-medium text-gray-700">
              Continue with Google
            </span>
          </button>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Email Form */}
          <form onSubmit={handleEmailContinue}>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={isLoading || !email}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-6"
            >
              {isLoading ? "Loading..." : "Continue"}
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="text-primary font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
