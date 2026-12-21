"use client";

import { PrinterIcon } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-x-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
    >
      <PrinterIcon className="size-4" aria-hidden="true" />
      Print or save as PDF
    </button>
  );
}
