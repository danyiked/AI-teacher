"use client";

import { SignInButton, UserButton, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { MobileSidebar } from "./mobile-sidebar";

export const Navbar = () => {
  const { isSignedIn } = useAuth();
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Companions", href: "/companions" },
    { label: "My Journey", href: "/my-journey" },
  ];

  return (
    <nav className="navbar">
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
          <Image
            src="/images/logo.svg"
            alt="Converso AI"
            width={46}
            height={44}
            priority
          />
          <span className="text-xl font-bold text-primary max-md:hidden">
            converso.ai
          </span>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {navItems.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === href
                ? "text-primary font-semibold"
                : "text-foreground/60"
            )}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <SignInButton mode="modal">
            <button className="btn-sign-in">Sign In</button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
};
