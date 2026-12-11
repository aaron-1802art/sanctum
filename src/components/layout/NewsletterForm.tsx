"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      return;
    }
    setStatus("submitted");
  };

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="flex items-start gap-3 border border-bone/25 bg-charcoal/40 p-4"
      >
        <Check className="h-4 w-4 text-bone shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="label-archival text-bone">
            DISPATCH NOTED — {email}
          </p>
          <p className="text-xs text-muted leading-relaxed">
            Preview registration captured locally. Live email capture activates
            with Phase 02 Shopify storefront launch.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2">
        <label htmlFor="sanctum-newsletter-email" className="sr-only">
          Email address for SANCTUM release updates
        </label>
        <input
          id="sanctum-newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="ENTER YOUR EMAIL"
          className="w-full min-h-[46px] bg-charcoal/40 border border-stone/35 px-4 text-xs tracking-[0.14em] text-bone placeholder:text-stone focus:border-bone focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-bone bg-bone px-6 label-archival text-canvas transition-colors duration-200 hover:bg-transparent hover:text-bone shrink-0"
        >
          <span>Join Dispatch</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      {status === "error" ? (
        <p className="label-archival text-bone/90">
          Please enter a valid email address.
        </p>
      ) : (
        <p className="text-xs text-stone">
          First-drop access and private lookbook dispatches. No spam.
        </p>
      )}
    </form>
  );
}

