"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"
import { SITE_URL } from "@/lib/site"

export function CopyMacLink({ path, desktopLabel }: { path: string; desktopLabel?: string }) {
  const [status, setStatus] = useState<"ready" | "copied" | "manual">("ready")
  const link = new URL(path, SITE_URL).href

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setStatus("copied")
    } catch {
      setStatus("manual")
    }
  }

  return (
    <div className={desktopLabel ? "mac-link" : "mac-link lg:hidden"}>
      <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">
        {status === "copied" ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
        <span aria-live="polite">
          <span className="lg:hidden">{status === "copied" ? "Copied · Open on your Mac" : "Copy link for my Mac"}</span>
          {desktopLabel && <span className="hidden lg:inline">{status === "copied" ? "Link copied" : desktopLabel}</span>}
        </span>
      </button>
      {status === "manual" && (
        <label className="block text-sm">
          Copy this address
          <input value={link} readOnly onFocus={e => e.currentTarget.select()} className="mt-1 block w-full rounded-lg border bg-background p-2 text-base" />
        </label>
      )}
    </div>
  )
}
