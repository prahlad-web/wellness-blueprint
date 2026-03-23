/** @jsxImportSource react */
"use client";

import React from "react";
import Link from "next/link";
import { X, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ExitIntentModal() {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      if (localStorage.getItem("wb_exit_shown") === "1") return;
    } catch {}

    const show = () => {
      setOpen(true);
      try {
        localStorage.setItem("wb_exit_shown", "1");
      } catch {}
    };

    const timer = setTimeout(() => {
      show();
    }, 30000);

    const onMouseOut = (e: MouseEvent) => {
      if ((e as any).toElement === null && (e as any).relatedTarget === null && e.clientY <= 0) {
        clearTimeout(timer);
        show();
      }
    };

    if (window.matchMedia("(pointer: fine)").matches) {
      document.addEventListener("mouseout", onMouseOut);
    }
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  if (!mounted) return null;
  if (!open) return null;

  const close = () => setOpen(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={close}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-zinc-100 bg-white/95 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="flex items-center justify-between p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">Secure & Private</span>
          </div>
          <button
            type="button"
            onClick={close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-4 pb-5 sm:px-6 sm:pb-6">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">Before You Go</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Get free, no‑obligation quotes from verified US providers. It takes under two minutes.
          </p>
          <div className="mt-5">
            <Button className="h-12 w-full rounded-xl text-base shadow-[0_4px_24px_rgba(0,0,0,0.05)]" asChild>
              <Link href="/#get-started" onClick={close}>
                Claim Your Free Quote
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
