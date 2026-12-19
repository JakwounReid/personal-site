"use client";

import { useState } from "react";
import { ArrowIcon } from "@/components/ui";

type Props = {
  /** Subscriber source tag, must be allowed in /api/subscribe. */
  source: string;
  /** File the success state offers. */
  file: string;
  buttonLabel: string;
  downloadLabel: string;
  successTitle: string;
  successBody: string;
  /** Analytics position label. */
  position: string;
};

// Email-gated download: signs the visitor up through /api/subscribe, then shows the file.
export default function DownloadForm({ source, file, buttonLabel, downloadLabel, successTitle, successBody, position }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }
      setStatus("success");
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", `${source}_signup`, { position });
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-blue-500/40 bg-blue-950/20 p-6">
        <p className="font-bold text-white">{successTitle}</p>
        <p className="mt-1 text-sm text-neutral-400">{successBody}</p>
        <a
          href={file}
          download
          className="group mt-4 inline-flex items-center gap-2 border border-blue-400 bg-blue-400 px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400"
        >
          {downloadLabel}
          <ArrowIcon />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        placeholder="your@email.com"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="min-w-0 flex-1 border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-blue-500/60"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="group inline-flex items-center justify-center gap-2 border border-blue-400 bg-blue-400 px-6 py-3 text-sm font-bold uppercase tracking-widest text-black transition-all duration-200 hover:bg-transparent hover:text-blue-400 disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : buttonLabel}
        <ArrowIcon />
      </button>
      {status === "error" && <p className="text-xs text-red-400 sm:self-center">{errorMsg}</p>}
    </form>
  );
}
