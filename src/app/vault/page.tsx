"use client";

import { History, Trash2, Lock } from "lucide-react";
import { useSecretStore } from "@/src/store/useSecretStore";
import { PIIMetadata } from "@/src/lib/patterns";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/BottomNav";

const TYPE_EMOJI: Record<string, string> = {
  email: "✉️",
  creditCard: "💳",
  phoneUS: "📞",
  phoneInternational: "🌍",
  ssn: "🪪",
  usPassport: "📘",
  driversLicense: "🚗",
};

export default function VaultPage() {
  const { secrets, clearSecrets } = useSecretStore();

  // Group by type for display
  const grouped = secrets.reduce(
    (acc, s) => {
      if (!acc[s.type]) acc[s.type] = [];
      acc[s.type].push(s);
      return acc;
    },
    {} as Record<string, typeof secrets>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-1.5">
              <History className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-foreground">Vault</h1>
            </div>
          </div>
          {secrets.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSecrets}
              className="gap-1.5 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pt-4">
        {secrets.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <div className="rounded-3xl bg-muted p-6">
              <Lock className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Vault is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Masked tokens will be stored here for the current session.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="mb-5 rounded-2xl bg-muted/50 p-3 ring-1 ring-border">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {secrets.length} token{secrets.length !== 1 ? "s" : ""}
                </span>{" "}
                stored in session memory. Cleared when you leave or reset.
              </p>
            </div>

            {/* Grouped token list */}
            <div className="flex flex-col gap-4">
              {Object.entries(grouped).map(([type, items]) => {
                const meta =
                  PIIMetadata[type as keyof typeof PIIMetadata];
                const emoji = TYPE_EMOJI[type] ?? "🔒";
                return (
                  <div key={type}>
                    <div className="mb-2 flex items-center gap-2">
                      <span>{emoji}</span>
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {meta?.label ?? type}
                      </h2>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {items.length}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-2">
                      {items.map((secret) => (
                        <div
                          key={secret.token}
                          className="rounded-2xl bg-card p-4 ring-1 ring-border"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-mono text-xs font-semibold text-primary">
                                {secret.token}
                              </p>
                              <p className="mt-1 truncate font-mono text-xs text-muted-foreground">
                                → {secret.originalValue}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
