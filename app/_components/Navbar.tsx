"use client";

import { Button } from "@/components/ui/button";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Package } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="p-2">
      <div className="container mx-auto px-4 h-23 shadow-sm flex items-center justify-between">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={110} height={110} priority />
        </Link>
        <div className="flex gap-6">
          <Link
            href="/"
            className="hover:text-emerald-600 transition-colors duration-300"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="hover:text-emerald-600 transition-colors duration-300"
          >
            Products
          </Link>
          <Link
            href="/dashboard"
            className="hover:text-emerald-600 transition-colors duration-300"
          >
            Dashboard
          </Link>
        </div>
        <div className="flex gap-4">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button>Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button>Sign Up</Button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Link
                  label="Orders"
                  labelIcon={<Package size={15} />}
                  href="/orders"
                />
              </UserButton.MenuItems>
            </UserButton>
          </Show>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
