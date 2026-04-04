"use client";

import { useState } from "react";
import { useOmitEngine } from "../hooks/useOmitEngine";
import { useSecretStore } from "../store/useSecretStore";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Copy, Check, Lock, LockOpen, Trash2, Settings2 } from "lucide-react";

// Custom Toggle Component (No extra installation needed!)
function SimpleToggle({ checked, onChange, label }: { checked: boolean; onChange: (c: boolean) => void; label: string }) {
  return (
    <label className="flex items-center space-x-2 cursor-pointer group">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-8 h-4 rounded-full transition-colors relative outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 ${checked ? 'bg-slate-900' : 'bg-slate-300'}`}
      >
        <div className={`absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white transition-transform shadow-sm ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
      <span className="text-xs font-medium text-slate-600 select-none group-hover:text-slate-900">{label}</span>
    </label>
  );
}

// Friendly labels for our Analytics Bar
const typeLabels: Record<string, string> = {
  email: "Emails",
  creditCard: "Credit Cards",
  phoneUS: "US Phones",
  phoneInternational: "Intl Phones",
  ssn: "SSNs",
  usPassport: "Passports",
  driversLicense: "Driver's Licenses"
};

export default function OmitHome() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [copied, setCopied] = useState(false);
  
  // Scrubber Options State
  const [options, setOptions] = useState({
    email: true,
    creditCard: true,
    phone: true,
    ssn: true,
  });
  
  // Connect Engine & Store
  const { scrubText, restoreText, isProcessing } = useOmitEngine();
  const { secrets, clearSecrets } = useSecretStore();

  const handleScrub = async () => {
    if (!inputText) return;
    try {
      // Pass the user's toggle options to the engine!
      const safeText = await scrubText(inputText, options);
      setOutputText(safeText);
    } catch (error) {
      console.error("Scrubbing failed:", error);
    }
  };

  const handleRestore = () => {
    if (!inputText) return;
    const restored = restoreText(inputText);
    setOutputText(restored);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
    clearSecrets(); // Wipe the memory vault clean!
  };

  // Calculate stats for the Analytics Bar
  const stats = secrets.reduce((acc, secret) => {
    acc[secret.type] = (acc[secret.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 selection:bg-slate-200">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="text-center space-y-3 mb-8 mt-4">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-slate-900 rounded-2xl shadow-lg">
              <Shield className="h-8 w-8 text-slate-50" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">Omit</h1>
          <p className="text-slate-500 font-medium">
            Securely mask sensitive data before sending it to AI.
          </p>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 mt-2 shadow-sm">
            🟢 100% Local Browser Engine
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Input Panel */}
          <Card className="shadow-sm border-slate-200 flex flex-col overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 bg-white">
              <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Input Area
              </CardTitle>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleClear} 
                className="h-8 text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <Trash2 className="w-4 h-4 mr-2" /> Clear
              </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col bg-white pt-0">
              
              {/* Detection Rules (Toggles) */}
              <div className="flex flex-wrap gap-x-5 gap-y-3 pb-3 mb-3 border-b border-slate-100">
                <div className="flex items-center w-full mb-1">
                  <Settings2 className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Detection Rules</span>
                </div>
                <SimpleToggle checked={options.email} onChange={(c) => setOptions({...options, email: c})} label="Emails" />
                <SimpleToggle checked={options.creditCard} onChange={(c) => setOptions({...options, creditCard: c})} label="Credit Cards" />
                <SimpleToggle checked={options.phone} onChange={(c) => setOptions({...options, phone: c})} label="Phones" />
                <SimpleToggle checked={options.ssn} onChange={(c) => setOptions({...options, ssn: c})} label="IDs & SSN" />
              </div>

              <Textarea
                placeholder="Step 1: Paste RAW text here to mask it...&#10;&#10;--- OR ---&#10;&#10;Step 2: Paste AI's REPLY here to unmask it..."
                className="flex-1 min-h-50 resize-none font-mono text-sm leading-relaxed border-slate-200 focus-visible:ring-slate-300"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 w-full">
                <Button 
                  onClick={handleScrub} 
                  disabled={isProcessing || !inputText} 
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition-all active:scale-[0.98]"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  {isProcessing ? "Processing..." : "Mask PII"}
                </Button>
                <Button 
                  onClick={handleRestore} 
                  disabled={!inputText} 
                  variant="outline" 
                  className="w-full border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm transition-all active:scale-[0.98]"
                >
                  <LockOpen className="w-4 h-4 mr-2" />
                  Unmask AI Reply
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <Card className="shadow-md bg-slate-900 text-slate-50 border-slate-800 flex flex-col overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 bg-slate-900">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Result Output
              </CardTitle>
              <Button 
                size="sm" 
                variant="secondary" 
                onClick={handleCopy} 
                disabled={!outputText}
                className="bg-slate-800 text-slate-100 hover:bg-slate-700 hover:text-white border border-slate-700 h-8 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 mr-2 text-green-400" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col bg-slate-900 pt-0">
              <Textarea
                readOnly
                placeholder="Processed text will appear here..."
                className="flex-1 min-h-50 resize-none font-mono text-sm leading-relaxed bg-slate-950 border-slate-800 text-slate-200 placeholder:text-slate-600 focus-visible:ring-slate-700 selection:bg-slate-700"
                value={outputText}
              />

              {/* Analytics Bar (Only shows if things were protected) */}
              {secrets.length > 0 && (
                <div className="mt-4 p-3 bg-slate-950 rounded-lg border border-slate-800 flex flex-wrap gap-2 items-center">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-bold mr-2 flex items-center">
                    <Shield className="w-3.5 h-3.5 mr-1.5 text-green-400"/> Protected ({secrets.length}):
                  </span>
                  {Object.entries(stats).map(([type, count]) => (
                    <Badge key={type} variant="secondary" className="bg-slate-800 text-slate-300 border-slate-700">
                      {typeLabels[type] || type}: <span className="ml-1 text-white font-bold">{count}</span>
                    </Badge>
                  ))}
                </div>
              )}

            </CardContent>
          </Card>
          
        </div>
      </div>
    </main>
  );
}