"use client";

import Link from "next/link";
import { Shield, Lock, Zap, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Shield,
    title: "Privacy-First",
    description: "All processing happens in your browser. Zero data leaves your device.",
  },
  {
    icon: Lock,
    title: "Reversible Tokens",
    description: "Masked data can be restored after AI responds. Your session, your control.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Client-side engine detects PII in milliseconds with no server round-trips.",
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "See exactly what's masked. No black boxes, no hidden processing.",
  },
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-background px-6 py-12">
      <div className="mx-auto flex w-full max-w-sm flex-1 flex-col">
        {/* Hero */}
        <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-3xl bg-primary p-5 shadow-lg">
              <Shield className="h-12 w-12 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-5xl font-bold tracking-tight text-foreground">
                Omit
              </h1>
              <p className="mt-2 text-lg font-medium text-muted-foreground">
                Privacy-First PII Scrubber
              </p>
            </div>
          </div>

          <p className="max-w-xs text-base text-muted-foreground">
            Mask sensitive data before sharing with AI assistants. Stay private,
            stay in control.
          </p>

          {/* Feature cards */}
          <div className="grid w-full grid-cols-2 gap-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col gap-2 rounded-2xl bg-muted/50 p-4 text-left ring-1 ring-border"
              >
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col gap-3">
          <Button asChild size="lg" className="h-14 rounded-2xl text-base font-semibold">
            <Link href="/scrubber">Get Started</Link>
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            🟢 100% local · No account required · Open source
          </p>
        </div>
      </div>
    </main>
  );
}
