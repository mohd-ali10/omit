"use client";

import { SlidersHorizontal, RotateCcw } from "lucide-react";
import { useSettingsStore, RulesConfig } from "@/src/store/useSettingsStore";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";

interface RuleItem {
  key: keyof RulesConfig;
  label: string;
  description: string;
  examples: string;
}

const RULE_ITEMS: RuleItem[] = [
  {
    key: "email",
    label: "Email Addresses",
    description: "Detects standard email formats",
    examples: "john@example.com",
  },
  {
    key: "creditCard",
    label: "Credit Cards",
    description: "Luhn-validated card numbers",
    examples: "4111 1111 1111 1111",
  },
  {
    key: "phone",
    label: "Phone Numbers",
    description: "US and international formats",
    examples: "(555) 867-5309, +44 20 7946 0958",
  },
  {
    key: "ssn",
    label: "SSN & ID Numbers",
    description: "Social Security, passports, and driver's licenses",
    examples: "123-45-6789",
  },
];

export default function RulesPage() {
  const { rules, setRule, resetRules } = useSettingsStore();

  const enabledCount = Object.values(rules).filter(Boolean).length;

  return (
    <div className="flex min-h-screen flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-1.5">
              <SlidersHorizontal className="h-4 w-4 text-primary-foreground" />
            </div>
            <h1 className="text-base font-semibold text-foreground">
              Detection Rules
            </h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={resetRules}
            className="gap-1.5 text-muted-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pt-4">
        {/* Summary */}
        <div className="mb-5 rounded-2xl bg-muted/50 p-4 ring-1 ring-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {enabledCount} of {RULE_ITEMS.length}
            </span>{" "}
            detection rules enabled. Toggle rules to control which types of PII
            are masked during scrubbing.
          </p>
        </div>

        {/* Rule list */}
        <div className="flex flex-col gap-3">
          {RULE_ITEMS.map(({ key, label, description, examples }) => (
            <div
              key={key}
              className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-border transition-opacity"
              style={{ opacity: rules[key] ? 1 : 0.6 }}
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {description}
                </p>
                <p className="mt-1 truncate font-mono text-xs text-muted-foreground/70">
                  e.g. {examples}
                </p>
              </div>
              <Switch
                checked={rules[key]}
                onCheckedChange={(checked) => setRule(key, checked)}
                aria-label={`Toggle ${label}`}
              />
            </div>
          ))}
        </div>

        {/* Info note */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Rule changes apply to the next scrubbing session.
        </p>
      </main>

      <BottomNav />
    </div>
  );
}
