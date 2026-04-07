"use client";

import { BarChart2, Shield } from "lucide-react";
import { useSecretStore } from "@/src/store/useSecretStore";
import { PIIMetadata } from "@/src/lib/patterns";
import { BottomNav } from "@/components/BottomNav";

const TYPE_COLORS: Record<string, string> = {
  email: "bg-blue-500",
  creditCard: "bg-orange-500",
  phoneUS: "bg-green-500",
  phoneInternational: "bg-teal-500",
  ssn: "bg-purple-500",
  usPassport: "bg-pink-500",
  driversLicense: "bg-yellow-500",
};

const TYPE_LABELS: Record<string, string> = {
  email: "Email Addresses",
  creditCard: "Credit Cards",
  phoneUS: "US Phone Numbers",
  phoneInternational: "International Phones",
  ssn: "Social Security Numbers",
  usPassport: "US Passports",
  driversLicense: "Driver's Licenses",
};

export default function AnalyticsPage() {
  const secrets = useSecretStore((s) => s.secrets);

  // Build per-type stats
  const statsByType = secrets.reduce(
    (acc, s) => {
      acc[s.type] = (acc[s.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const sortedTypes = Object.entries(statsByType).sort((a, b) => b[1] - a[1]);
  const total = secrets.length;

  return (
    <div className="flex min-h-screen flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <div className="rounded-xl bg-primary p-1.5">
            <BarChart2 className="h-4 w-4 text-primary-foreground" />
          </div>
          <h1 className="text-base font-semibold text-foreground">Analytics</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pt-4">
        {total === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <div className="rounded-3xl bg-muted p-6">
              <Shield className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">No data yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Use the Scrubber to mask PII and stats will appear here.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Summary card */}
            <div className="mb-5 rounded-2xl bg-primary/5 p-5 ring-1 ring-primary/20">
              <p className="text-3xl font-bold text-foreground">{total}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Total PII items masked this session
              </p>
            </div>

            {/* Bar chart */}
            <div className="flex flex-col gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Breakdown
              </h2>
              {sortedTypes.map(([type, count]) => {
                const pct = Math.round((count / total) * 100);
                const color = TYPE_COLORS[type] ?? "bg-primary";
                const label =
                  TYPE_LABELS[type] ??
                  PIIMetadata[type as keyof typeof PIIMetadata]?.label ??
                  type;
                return (
                  <div key={type} className="rounded-2xl bg-card p-4 ring-1 ring-border">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {label}
                      </span>
                      <span className="text-sm font-bold text-foreground">
                        {count}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${color} transition-all duration-500`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="mt-1 text-right text-xs text-muted-foreground">
                      {pct}% of total
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Unique vs duplicates */}
            <div className="mt-5 rounded-2xl bg-card p-4 ring-1 ring-border">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Session Details
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-2xl font-bold text-foreground">{total}</p>
                  <p className="text-xs text-muted-foreground">Items masked</p>
                </div>
                <div className="rounded-xl bg-muted/50 p-3">
                  <p className="text-2xl font-bold text-foreground">
                    {sortedTypes.length}
                  </p>
                  <p className="text-xs text-muted-foreground">PII types found</p>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
