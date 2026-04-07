"use client";

import { useState } from "react";
import { Shield, Copy, Check, Lock, LockOpen, Trash2 } from "lucide-react";
import { useOmitEngine } from "@/src/hooks/useOmitEngine";
import { useSecretStore } from "@/src/store/useSecretStore";
import { useSettingsStore } from "@/src/store/useSettingsStore";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/BottomNav";

const typeLabels: Record<string, string> = {
  email: "Email",
  creditCard: "Card",
  phoneUS: "Phone",
  phoneInternational: "Intl Phone",
  ssn: "SSN",
  usPassport: "Passport",
  driversLicense: "License",
};

export default function ScrubberPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { scrubText, restoreText, isProcessing } = useOmitEngine();
  const { secrets, clearSecrets } = useSecretStore();
  const rules = useSettingsStore((s) => s.rules);

  const handleScrub = async () => {
    if (!inputText.trim()) return;
    setError(null);
    try {
      const safeText = await scrubText(inputText, rules);
      setOutputText(safeText);
    } catch (err) {
      setError("Scrubbing failed. Please try again.");
      console.error("Scrubbing failed:", err);
    }
  };

  const handleRestore = () => {
    if (!inputText.trim()) return;
    const restored = restoreText(inputText);
    setOutputText(restored);
  };

  const handleCopy = async () => {
    if (!outputText) return;
    await navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    setError(null);
    clearSecrets();
  };

  const stats = secrets.reduce(
    (acc, s) => {
      acc[s.type] = (acc[s.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
        <div className="mx-auto flex max-w-lg items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-1.5">
              <Shield className="h-4 w-4 text-primary-foreground" />
            </div>
            <h1 className="text-base font-semibold text-foreground">Scrubber</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="gap-1.5 text-muted-foreground"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-4 px-4 pt-4">
        {/* Detection counter */}
        {secrets.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-primary/5 p-3 ring-1 ring-primary/20">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">
                {secrets.length} item{secrets.length !== 1 ? "s" : ""} masked
              </span>
            </div>
            {Object.entries(stats).map(([type, count]) => (
              <Badge key={type} variant="secondary" className="text-xs">
                {typeLabels[type] || type}: {count}
              </Badge>
            ))}
          </div>
        )}

        {/* Input area */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Input
          </label>
          <Textarea
            placeholder={"Paste text with sensitive data here...\n\nStep 1 → Mask PII before sending to AI\nStep 2 → Paste AI reply here to unmask"}
            className="min-h-44 resize-none font-mono text-sm leading-relaxed"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleScrub}
            disabled={isProcessing || !inputText.trim()}
            className="h-12 gap-2 rounded-xl text-sm font-semibold"
          >
            <Lock className="h-4 w-4" />
            {isProcessing ? "Processing…" : "Mask PII"}
          </Button>
          <Button
            onClick={handleRestore}
            disabled={!inputText.trim() || secrets.length === 0}
            variant="outline"
            className="h-12 gap-2 rounded-xl text-sm font-semibold"
          >
            <LockOpen className="h-4 w-4" />
            Unmask
          </Button>
        </div>

        {/* Error state */}
        {error && (
          <div className="rounded-xl bg-destructive/10 p-3 text-sm text-destructive ring-1 ring-destructive/20">
            {error}
          </div>
        )}

        {/* Output area */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Output
            </label>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              disabled={!outputText}
              className="h-7 gap-1.5 text-xs text-muted-foreground"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <Textarea
            readOnly
            placeholder="Processed text appears here…"
            className="min-h-44 resize-none font-mono text-sm leading-relaxed"
            value={outputText}
          />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
