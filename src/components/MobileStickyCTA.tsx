"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function MobileStickyCTA() {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 border-t bg-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] lg:hidden">
      <Link
        href="/#get-started"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-700 text-lg font-bold text-white shadow-lg shadow-primary/30 transition-all active:scale-[0.98]"
      >
        Get Free Quote <ArrowRight className="h-5 w-5" />
      </Link>
      <p className="mt-2 text-center text-[10px] text-zinc-500">
        No obligation • Secure • Free consultation
      </p>
    </div>
  );
}
