"use client";

import { Settings, Moon, Sun, Monitor, Trash2, ShieldCheck, Info } from "lucide-react";
import { useSettingsStore, Theme } from "@/src/store/useSettingsStore";
import { useSecretStore } from "@/src/store/useSecretStore";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";

const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export default function SettingsPage() {
  const { theme, setTheme } = useSettingsStore();
  const clearSecrets = useSecretStore((s) => s.clearSecrets);

  return (
    <div className="flex min-h-screen flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <div className="rounded-xl bg-primary p-1.5">
            <Settings className="h-4 w-4 text-primary-foreground" />
          </div>
          <h1 className="text-base font-semibold text-foreground">Settings</h1>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pt-4">
        {/* Appearance section */}
        <Section title="Appearance">
          <div className="rounded-2xl bg-card ring-1 ring-border overflow-hidden">
            <div className="p-4">
              <p className="text-sm font-medium text-foreground">Theme</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Choose your preferred color scheme
              </p>
            </div>
            <div className="grid grid-cols-3 divide-x divide-border border-t border-border">
              {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  onClick={() => setTheme(value)}
                  className={`flex flex-col items-center gap-1.5 py-3 text-xs font-medium transition-colors ${
                    theme === value
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {theme === value && (
                    <div className="h-1 w-1 rounded-full bg-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Privacy section */}
        <Section title="Privacy">
          <div className="flex flex-col gap-2">
            <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    100% Client-Side Processing
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    All PII detection and masking happens in your browser. No
                    data is ever sent to any server.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Session Memory
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Masked tokens are stored in memory only for this session
                  </p>
                </div>
                <Switch
                  checked={true}
                  disabled
                  aria-label="Session memory (always on)"
                />
              </div>
            </div>
          </div>
        </Section>

        {/* Data section */}
        <Section title="Data">
          <div className="rounded-2xl bg-card ring-1 ring-border overflow-hidden">
            <button
              onClick={clearSecrets}
              className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-muted/50 active:bg-muted"
            >
              <div className="rounded-lg bg-destructive/10 p-2">
                <Trash2 className="h-4 w-4 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-medium text-destructive">
                  Clear Session Vault
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Remove all masked tokens from memory
                </p>
              </div>
            </button>
          </div>
        </Section>

        {/* About section */}
        <Section title="About">
          <div className="rounded-2xl bg-card p-4 ring-1 ring-border">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Omit</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Privacy-first PII scrubber for AI workflows
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>v0.1.0</span>
                  <span>·</span>
                  <span>Open Source</span>
                  <span>·</span>
                  <span>MIT License</span>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <BottomNav />
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6">
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h2>
      {children}
    </div>
  );
}
