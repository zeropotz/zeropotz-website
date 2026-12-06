"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface CampaignInquiryFormProps {
  initialCreatorSlug?: string;
  initialCreatorPublicId?: string;
  initialCreatorName?: string;
  initialTopic?: string;
  fallbackBrandSignUpUrl: string;
}

export function CampaignInquiryForm({
  initialCreatorSlug = "",
  initialCreatorPublicId = "",
  initialCreatorName = "",
  initialTopic = "",
  fallbackBrandSignUpUrl,
}: CampaignInquiryFormProps) {
  const [name, setName] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [workEmail, setWorkEmail] = React.useState("");
  const [goal, setGoal] = React.useState(initialTopic ? `Focus: ${initialTopic}\n` : "");
  const [targetMarketOrLanguage, setTargetMarketOrLanguage] = React.useState("");
  const [timeline, setTimeline] = React.useState("");
  const [budgetBand, setBudgetBand] = React.useState("");
  const [preferredCreatorName, setPreferredCreatorName] = React.useState(initialCreatorName);

  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = React.useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFallbackUrl(null);

    try {
      const response = await fetch("/api/campaign-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          workEmail,
          goal,
          targetMarketOrLanguage,
          timeline: timeline || undefined,
          budgetBand: budgetBand || undefined,
          preferredCreatorName: preferredCreatorName || undefined,
          preferredCreatorSlug:
            preferredCreatorName === initialCreatorName ? initialCreatorSlug || undefined : undefined,
          preferredCreatorPublicId:
            preferredCreatorName === initialCreatorName
              ? initialCreatorPublicId || undefined
              : undefined,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceCode?: string | null;
        error?: string;
        fallbackAppUrl?: string;
      };

      if (!response.ok || !data.ok) {
        setError(data.error || "Unable to submit your inquiry right now.");
        setFallbackUrl(data.fallbackAppUrl || fallbackBrandSignUpUrl);
        return;
      }

      setSubmittedRef(data.referenceCode || null);
      setSubmitted(true);
    } catch {
      setError("Network error while sending your inquiry. Please try again.");
      setFallbackUrl(fallbackBrandSignUpUrl);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900">Campaign inquiry received</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, {name}. The zeropotz agency team will review your brief for {company} and
          follow up at <strong>{workEmail}</strong>.
        </p>
        {submittedRef ? (
          <p className="mt-3 text-xs font-medium text-slate-500">
            Reference ID: <span className="font-mono text-slate-800">{submittedRef}</span>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      {initialCreatorName ? (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-sm text-indigo-900">
          Prefilled creator interest: <strong>{initialCreatorName}</strong>
        </div>
      ) : null}
      {initialTopic ? (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-sm text-indigo-900">
          Selected starting point: <strong>{initialTopic}</strong>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="mb-1.5 block text-sm font-medium text-slate-800">
            Your name <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Riya Mehta"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
          />
        </div>

        <div>
          <label htmlFor="inquiry-company" className="mb-1.5 block text-sm font-medium text-slate-800">
            Company / Brand <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Monsoon Pantry"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-email" className="mb-1.5 block text-sm font-medium text-slate-800">
            Work email <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="you@company.com"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
          />
        </div>

        <div>
          <label htmlFor="inquiry-market" className="mb-1.5 block text-sm font-medium text-slate-800">
            Target market or language <span className="text-red-600">*</span>
          </label>
          <input
            id="inquiry-market"
            type="text"
            required
            value={targetMarketOrLanguage}
            onChange={(e) => setTargetMarketOrLanguage(e.target.value)}
            placeholder="e.g. Gujarat · Gujarati & Hindi"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-goal" className="mb-1.5 block text-sm font-medium text-slate-800">
          Campaign goal <span className="text-red-600">*</span>
        </label>
        <textarea
          id="inquiry-goal"
          required
          rows={4}
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Tell us about your product launch, target audience, and deliverables..."
          className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="inquiry-timeline" className="mb-1.5 block text-sm font-medium text-slate-800">
            Timeline (optional)
          </label>
          <input
            id="inquiry-timeline"
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            placeholder="e.g. Next 4 weeks"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900"
          />
        </div>

        <div>
          <label htmlFor="inquiry-budget" className="mb-1.5 block text-sm font-medium text-slate-800">
            Budget band (optional)
          </label>
          <select
            id="inquiry-budget"
            value={budgetBand}
            onChange={(e) => setBudgetBand(e.target.value)}
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900"
          >
            <option value="">Prefer to discuss</option>
            <option value="under-1l">Under ₹1,00,000</option>
            <option value="1l-5l">₹1,00,000 – ₹5,00,000</option>
            <option value="5l-15l">₹5,00,000 – ₹15,00,000</option>
            <option value="15l-plus">₹15,00,000+</option>
          </select>
        </div>

        <div>
          <label htmlFor="inquiry-creator" className="mb-1.5 block text-sm font-medium text-slate-800">
            Preferred creator (optional)
          </label>
          <input
            id="inquiry-creator"
            type="text"
            value={preferredCreatorName}
            onChange={(e) => setPreferredCreatorName(e.target.value)}
            placeholder="Creator name or slug"
            className="min-h-[44px] w-full rounded-full border border-slate-200 bg-white px-4 text-sm text-slate-900"
          />
        </div>
      </div>

      {error ? (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <p>{error}</p>
          {fallbackUrl ? (
            <a
              href={fallbackUrl}
              className="mt-2 inline-flex items-center gap-1 font-medium text-indigo-700 hover:underline"
            >
              Open app
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-xs text-slate-500">
          No account required to inquire. Your details go directly to the zeropotz agency team.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className={buttonVariants({ variant: "default" })}
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Sending..." : "Send brief"}
        </button>
      </div>
    </form>
  );
}
