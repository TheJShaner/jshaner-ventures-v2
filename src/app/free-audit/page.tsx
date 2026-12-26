"use client";

import { useState } from "react";
import MaterialIcon from "@/components/MaterialIcon";
import { submitFormspree } from "@/lib/formspree";

export default function FreeAuditPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  return (
    <div className="z-10 mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-8 sm:px-6 md:gap-12 md:px-10 md:py-10 lg:px-12">
      {/* AI Abstract Block */}
      <section className="w-full border-l-2 border-primary bg-surface/40 backdrop-blur-sm p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <MaterialIcon icon="terminal" className="text-primary text-sm mt-1" filled />
          <p className="font-mono text-sm text-text-muted leading-relaxed uppercase tracking-wider">
            <span className="text-primary mr-2">SYS_MSG:</span>
            Free check of your website&apos;s SEO and AI visibility. No commitment. Results within 48 hours.
          </p>
        </div>
      </section>

      {/* Header */}
      <section className="w-full">
        <div className="flex items-center gap-4 mb-6">
          <span className="font-mono text-xs text-primary tracking-[0.3em] uppercase bg-primary/10 px-2 py-1 border border-primary/20">
            Free_Scan
          </span>
          <div className="h-px flex-1 bg-primary/20" />
        </div>
        <h1 className="font-mono text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-text-main sm:text-5xl lg:text-[56px]">
          Free Website <span className="text-primary">Audit.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
          Send me your website. I&apos;ll score your SEO, ask AI assistants whether they recommend you, and email you what I find.
        </p>
      </section>

      {/* What You'll Get */}
      <section className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: "query_stats", label: "SEO Score" },
          { icon: "smart_toy", label: "AI Visibility Score" },
          { icon: "checklist", label: "Every Check We Ran" },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-surface/30 border border-grid-line p-4 flex items-center gap-3 glow-hover transition-all"
          >
            <MaterialIcon icon={item.icon} className="text-primary text-xl" />
            <span className="font-mono text-xs text-text-main uppercase tracking-widest">
              {item.label}
            </span>
          </div>
        ))}
      </section>

      {/* Form */}
      {submitted ? (
        <section role="status" tabIndex={-1} ref={(el) => el?.focus()} className="glass-panel flex flex-col items-center gap-6 p-6 text-center sm:p-10 md:p-12">
          <MaterialIcon icon="check_circle" className="text-accent text-5xl" />
          <h2 className="text-text-main text-2xl font-mono font-medium">
            Got it.
          </h2>
          <p className="text-text-muted font-sans max-w-md">
            I&apos;ll check your site and email your results within 48 hours.
          </p>
        </section>
      ) : (
        <form
          action="https://formspree.io/f/mzdkgbpq"
          method="POST"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            setSubmitting(true);
            setSubmitError("");
            const ok = await submitFormspree(form.action, new FormData(form));
            setSubmitting(false);
            if (ok) setSubmitted(true);
            else setSubmitError("Submission failed. Please try again or email ops@jshaner.ventures.");
          }}
          className="flex flex-col gap-6 md:gap-8"
        >
          <input type="hidden" name="engagement" value="Free Website Audit" />

          {/* Name + Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="audit-name" className="font-mono text-xs text-primary uppercase tracking-widest">
                Name
              </label>
              <input
                id="audit-name"
                type="text"
                name="name"
                required
                placeholder="Full name"
                aria-label="Your full name"
                className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="audit-email" className="font-mono text-xs text-primary uppercase tracking-widest">
                Email
              </label>
              <input
                id="audit-email"
                type="email"
                name="email"
                required
                placeholder="you@company.com"
                aria-label="Your email address"
                className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* The AI check needs all three; see lead-extractor audit-lead --name --category --city --state */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="audit-business" className="font-mono text-xs text-primary uppercase tracking-widest">
                Business name
              </label>
              <input
                id="audit-business"
                type="text"
                name="business"
                required
                autoComplete="organization"
                placeholder="Your business"
                className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="audit-service" className="font-mono text-xs text-primary uppercase tracking-widest">
                What you do
              </label>
              <input
                id="audit-service"
                type="text"
                name="service"
                required
                autoComplete="off"
                placeholder="Plumber, daycare, diner"
                className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="audit-town" className="font-mono text-xs text-primary uppercase tracking-widest">
                Town and state
              </label>
              <input
                id="audit-town"
                type="text"
                name="town"
                required
                autoComplete="off"
                placeholder="Muncy, PA"
                className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Website URL */}
          <div className="flex flex-col gap-2">
            <label htmlFor="audit-website" className="font-mono text-xs text-primary uppercase tracking-widest">
              Website URL
            </label>
            <input
              id="audit-website"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              pattern="\s*\S+\.\S+\s*"
              title="Your website address, like yoursite.com"
              name="website"
              required
              placeholder="yoursite.com"
              aria-label="Your website URL"
              className="w-full bg-surface/50 border border-grid-line px-4 py-3 font-sans text-sm text-text-main transition-colors placeholder:text-text-muted/50 focus:border-primary focus:outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="bg-primary text-background font-bold text-xs uppercase tracking-widest px-8 py-4 border border-primary hover:bg-transparent hover:text-primary transition-all duration-300 flex items-center justify-center gap-3 w-full md:w-auto md:self-start mt-4"
          >
            {submitting ? "Submitting…" : "Request Audit"}
            <MaterialIcon icon="send" className="text-[18px]" />
          </button>
          {submitError && (
            <p role="alert" className="text-sm text-red-300">
              {submitError}
            </p>
          )}
        </form>
      )}

      {/* Direct Contact Fallback */}
      <section className="border-t border-grid-line/50 pt-8 flex flex-col gap-3">
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
          Direct Channels
        </p>
        <div className="flex flex-wrap gap-6">
          <a
            href="tel:+15703608689"
            className="flex items-center gap-2 font-mono text-sm text-primary transition-colors hover:text-text-main"
          >
            <MaterialIcon icon="call" className="text-[18px]" />
            570-360-8689
          </a>
          <a
            href="mailto:ops@jshaner.ventures"
            className="flex items-center gap-2 break-all font-mono text-sm text-primary transition-colors hover:text-text-main"
          >
            <MaterialIcon icon="mail" className="text-[18px]" />
            ops@jshaner.ventures
          </a>
        </div>
      </section>
    </div>
  );
}
