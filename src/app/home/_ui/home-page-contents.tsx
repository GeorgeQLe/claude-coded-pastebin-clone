"use client";

import { PasteForm } from "@/components/paste/paste-form";
import { SignoutButton } from "@/components/auth/signout-button";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const HomePageContents = () => {
  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Paste, Link, & Send
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/dashboard">My Pastes</Link>
            </Button>
            <SignoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create a New Paste
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Share your text, code, or any content with others. Create a paste, get a link, and share it anywhere.
          </p>
        </div>

        <PasteForm />
      </main>
    </div>
  );
};