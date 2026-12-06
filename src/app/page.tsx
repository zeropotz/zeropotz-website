import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Compass,
  Layers,
  ListChecks,
  MapPin,
  Megaphone,
  Rocket,
  Sparkles,
  User,
  UserCheck,
  Users,
} from "lucide-react";
import { listBrands, listCreators } from "@/lib/directory-api";
import { buildAppSignUpUrl } from "@/lib/env";
import {
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  getStaticPageRobots,
} from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { CreatorCard } from "@/components/directory/creator-card";
import { BrandCard } from "@/components/directory/brand-card";
import { HeroPlannerSearch } from "@/components/directory/hero-planner-search";
import { ProfileMarqueeRow } from "@/components/directory/profile-marquee-row";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { ProcessShowcase } from "@/components/home/process-showcase";
import { ServiceSkeletonCards } from "@/components/home/service-skeleton-cards";
import { WorkingOnBentoGrid } from "@/components/home/working-on-bento-grid";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const title = "Influencer Marketing Agency for Brands | zeropotz";
  const description =
    "zeropotz plans your campaign, produces the creative, and manages creator outreach, approvals, payments, and reporting.";
  const url = buildCanonicalUrl("/");

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    robots: getStaticPageRobots(true),
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "zeropotz",
      images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: "zeropotz" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/icons/icon-512.png"],
    },
  };
}

const TRUST_METRICS = [
  {
    icon: UserCheck,
    title: "Curated directory",
    description: "Agency-approved creator and brand profiles.",
  },
  {
    icon: Layers,
    title: "3-in-1",
    description: "Strategy, creative direction, and influencer marketing.",
  },
  {
    icon: ListChecks,
    title: "Fully managed",
    description: "From campaign planning to reporting.",
  },
  {
    icon: Users,
    title: "One team",
    description: "One point of contact from brief to payouts.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share the brief",
    client: "Share goals, market, and timeline",
    agency: "Qualify requirements and clarify objectives",
  },
  {
    step: "02",
    title: "Review the plan",
    client: "Review proposed strategy and creator mix",
    agency: "Build creative direction and creator shortlist",
  },
  {
    step: "03",
    title: "Approve the scope",
    client: "Approve quotation, deliverables, and roster",
    agency: "Confirm creator availability, contracts, and schedule",
  },
  {
    step: "04",
    title: "Launch the work",
    client: "Approve final content drafts",
    agency: "Manage production, creator comms, and publishing",
  },
  {
    step: "05",
    title: "Review the results",
    client: "Review campaign report against brief",
    agency: "Handle creator payouts and compile verified outcomes",
  },
];

const FAQS = [
  {
    q: "How do I start a campaign?",
    a: "Share your goal, audience, timeline, and budget range. We'll review your brief and discuss the right scope and next steps.",
  },
  {
    q: "Can I hire zeropotz for just one service?",
    a: "Yes. You can start with campaign strategy, creative production, or influencer marketing and scope the work around your brief.",
  },
  {
    q: "How is my campaign priced?",
    a: "We prepare a campaign quote based on scope, deliverables, production needs, and any agreed usage rights.",
  },
  {
    q: "Can I suggest or shortlist creators?",
    a: "Yes. Share creators you have in mind or shortlist profiles from the directory. We’ll review the fit and handle outreach.",
  },
  {
    q: "Who handles communication and payments?",
    a: "zeropotz manages creator communication, approvals, deliverables, and payouts.",
  },
  {
    q: "What reporting will I receive?",
    a: "We agree on the metrics before launch and report against them using the data available for your campaign.",
  },
];

export default async function HomePage() {
  const orgJsonLd = buildOrganizationJsonLd();
  const websiteJsonLd = buildWebSiteJsonLd();
  const creatorSignUpUrl = buildAppSignUpUrl("creator");

  const [creatorsRes, brandsRes] = await Promise.all([
    listCreators({ page: 1, limit: 12 }),
    listBrands({ page: 1, limit: 12 }),
  ]);

  const previewCreators = creatorsRes.status === "ok" ? creatorsRes.data.data : [];
  const previewBrands = brandsRes.status === "ok" ? brandsRes.data.data : [];
  const creatorsWithImages = previewCreators.filter((c) => Boolean(c.image?.assetId));
  const topThreeCreators = (
    creatorsWithImages.length >= 3 ? creatorsWithImages : previewCreators
  ).slice(0, 3);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* HERO */}
      <section className="zp-fluid-hero relative overflow-hidden rounded-b-[28px] px-4 pt-[var(--zp-hero-pt)] pb-[var(--zp-hero-pb)] sm:rounded-b-[36px] sm:px-6">
        <div aria-hidden="true" className="zp-hero-blob zp-hero-blob-1" />
        <div aria-hidden="true" className="zp-hero-blob zp-hero-blob-2" />
        <div aria-hidden="true" className="zp-hero-blob zp-hero-blob-3" />
        <div aria-hidden="true" className="zp-hero-vignette" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="zp-hero-title text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Influencer marketing agency for brands
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/90 sm:text-base">
            zeropotz plans your campaign, produces the creative, and manages creator outreach,
            approvals, payments, and reporting.
          </p>

          <HeroPlannerSearch />
        </div>
      </section>

      {/* BELOW THE HERO */}
      <div className="mx-auto max-w-[1280px] space-y-[var(--zp-section-gap)] px-[var(--zp-gutter-x)] pt-10 pb-14 sm:pt-12 sm:pb-20">
        {/* 1. Trust & Agency Metrics Strip */}
        <section
          aria-label="Agency highlights"
          className="rounded-[28px] border border-slate-200/70 bg-white px-6 py-7 shadow-2xs sm:rounded-[32px] sm:px-10 sm:py-9"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {TRUST_METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div key={metric.title}>
                  <Icon
                    className="h-6 w-6 text-indigo-600"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-lg font-bold tracking-tight text-slate-950 sm:text-xl">
                    {metric.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {metric.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
        {/* 2. Our Services (Trust strip omitted while approved client/partner logos are pending) */}
        <section aria-labelledby="services-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="services-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
                Strategy, creative, and creator execution under one roof.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Share your goal and who you want to reach. We’ll turn your brief into a campaign.
              </p>
            </div>
            <Link
              href="/for-brands"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-full px-4",
              })}
            >
              View all services
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ServiceSkeletonCards creators={previewCreators} />
        </section>

        {/* 4. What Are You Working On? (Selected Work omitted while approved project proof is pending) */}
        <section aria-labelledby="working-on-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="working-on-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
                What are you working on?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Choose a starting point and we’ll prefill your project inquiry.
              </p>
            </div>
            <Link
              href="/start-a-campaign"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-full px-4",
              })}
            >
              Discuss a project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <WorkingOnBentoGrid creators={previewCreators} />
        </section>

        {/* 5. Explore the Network */}
        <section aria-labelledby="network-heading" className="space-y-8">
          <div className="max-w-2xl">
            <h2 id="network-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
              The creator and brand directory behind the agency.
            </h2>
          </div>

          {previewCreators.length > 0 ? (
            <ProfileMarqueeRow
              title="Featured Creators"
              itemCount={previewCreators.length}
              rowLabel="Featured creators directory row"
              actionSlot={
                <Link
                  href="/creators"
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-full px-4",
                  })}
                >
                  Explore all creators
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            >
              {previewCreators.map((creator) => (
                <div key={creator.publicId} className="w-[272px] shrink-0 sm:w-[296px]">
                  <CreatorCard creator={creator} headingAs="h4" />
                </div>
              ))}
            </ProfileMarqueeRow>
          ) : null}

          {previewBrands.length > 0 ? (
            <ProfileMarqueeRow
              title="Brands in the directory"
              itemCount={previewBrands.length}
              rowLabel="Brands in the directory row"
              durationSeconds={54}
              actionSlot={
                <Link
                  href="/brands"
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-full px-4",
                  })}
                >
                  Explore all brands
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              }
            >
              {previewBrands.map((brand) => (
                <div key={brand.publicId} className="w-[272px] shrink-0 sm:w-[296px]">
                  <BrandCard brand={brand} headingAs="h4" />
                </div>
              ))}
            </ProfileMarqueeRow>
          ) : null}

          {previewCreators.length === 0 && previewBrands.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs sm:rounded-[36px] sm:p-8">
              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Browse approved creator and brand listings in the public directory, or share your
                brief directly with our team.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/creators"
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-full px-4",
                  })}
                >
                  Explore all creators
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/brands"
                  className={buttonVariants({
                    variant: "outline",
                    className: "rounded-full px-4",
                  })}
                >
                  Explore all brands
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : null}
        </section>

        {/* 6. Our Process */}
        <section aria-labelledby="process-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 id="process-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
                Five clear stages from brief to results.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                A structured workflow so you review milestones while our team handles execution.
              </p>
            </div>
            <Link
              href="/start-a-campaign"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-full px-4",
              })}
            >
              Discuss a project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ProcessShowcase steps={PROCESS_STEPS} />
        </section>

        {/* 7. Why zeropotz */}
        <section
          aria-labelledby="why-zeropotz-heading"
          className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs sm:rounded-[36px] sm:p-8 lg:p-10"
        >
          <div className="max-w-2xl">
            <h2
              id="why-zeropotz-heading"
              className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]"
            >
              Why zeropotz
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              One team brings strategy, creative production, and the{" "}
              <em className="italic">right</em> creators together for your campaign.
            </p>
          </div>

          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-7">
              <div className="border-b border-slate-100 pb-6 sm:pb-7">
                <User className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  One point of contact
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  One contact coordinates creator communication and campaign updates.
                </p>
              </div>

              <div className="border-b border-slate-100 pb-6 sm:pb-7">
                <CheckCircle2 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  Clear scope and approvals
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Review the shortlist, quote, and content drafts before launch.
                </p>
              </div>

              <div className="border-b border-slate-100 pb-6 sm:border-b-0 sm:pb-0">
                <Calendar className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  Managed execution
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  We handle contracts, scheduling, follow-ups, and creator payouts.
                </p>
              </div>

              <div>
                <BarChart3 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  Reporting tied to the brief
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Track deliverables and verified results against your goals.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[20px] border border-indigo-200/75 bg-indigo-50/55 p-6 sm:rounded-[24px] lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <MapPin className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>Example campaign</span>
                </div>
                <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  A product launch in Gujarat
                </h3>
              </div>

              <div className="relative mt-6 space-y-5">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[5px] border-l border-dashed border-indigo-300"
                />
                {[
                  "Plan the launch and set Gujarati and Hindi creative direction.",
                  "Shortlist vetted food and lifestyle creators by language and city.",
                  "Manage deliverables through post-launch reporting.",
                ].map((stepText) => (
                  <div key={stepText} className="relative flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="relative mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-indigo-600 bg-white"
                    />
                    <p className="text-sm leading-relaxed text-slate-700">{stepText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. About Us & For Creators */}
        <section aria-labelledby="about-heading" className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 id="about-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
              The team behind your campaign.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              We built zeropotz to make brand and creator work easier to run. Our team brings
              strategy, creative production, and influencer marketing together, from brief to
              reporting.
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className={buttonVariants({
                  variant: "outline",
                  className: "rounded-full px-4",
                })}
              >
                More about us
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[28px] border border-indigo-200/90 bg-white/40 p-6 sm:rounded-[36px] sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
                For creators
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Claim your directory listing, collaborate on brand briefs, and track approvals and
                payouts in the zeropotz app.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={creatorSignUpUrl}
                className={buttonVariants({
                  variant: "default",
                  className: "rounded-full px-4 shadow-sm shadow-indigo-600/20",
                })}
              >
                Apply for access
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/creators"
                className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
              >
                Find your profile
              </Link>
            </div>
          </div>
        </section>

        {/* 12. FAQ */}
        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="faq-heading" className="scroll-mt-24 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.12]">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              How we scope, price, and run campaigns at zeropotz.
            </p>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        {/* 13. Final CTA */}
        <section
          aria-labelledby="final-cta-heading"
          className="zp-final-cta-bg relative overflow-hidden rounded-[28px] p-6 shadow-lg sm:rounded-[36px] sm:p-10 lg:p-12"
        >
          <div aria-hidden="true" className="zp-final-cta-glow" />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                id="final-cta-heading"
                className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-[1.12]"
              >
                What are you working on?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
                Tell us what you’re planning. We’ll help you shape the strategy, creative, and
                creator partnerships around it.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/start-a-campaign"
                  className={buttonVariants({
                    variant: "default",
                    className: "rounded-full px-4 shadow-sm shadow-indigo-600/20",
                  })}
                >
                  Discuss a project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/creators"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "rounded-full border-white/20 bg-white/10 px-4 text-white hover:border-white/25 hover:bg-white/15 hover:text-white",
                  })}
                >
                  Explore creators
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                aria-hidden="true"
                className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-full border border-indigo-200/30 bg-indigo-200/12 shadow-xl backdrop-blur-md sm:max-w-[320px]"
              >
                {/* Orbit ring */}
                <div className="pointer-events-none absolute inset-11 rounded-full border border-dashed border-indigo-200/35 sm:inset-12" />

                {/* Centerpiece: top 3 creator avatars (or zeropotz mark fallback) */}
                <div className="relative z-10 flex h-full w-full items-center justify-center">
                  {topThreeCreators.length === 3 ? (
                    <div className="flex items-center justify-center">
                      <EntityAvatar
                        name=""
                        image={topThreeCreators[1]!.image}
                        size="md"
                        className="h-12 w-12 -mr-3 border-2 border-white/90 shadow-md ring-1 ring-slate-900/10"
                      />
                      <EntityAvatar
                        name=""
                        image={topThreeCreators[0]!.image}
                        size="lg"
                        className="relative z-10 h-16 w-16 border-2 border-white/90 shadow-lg ring-1 ring-slate-900/10"
                      />
                      <EntityAvatar
                        name=""
                        image={topThreeCreators[2]!.image}
                        size="md"
                        className="h-12 w-12 -ml-3 border-2 border-white/90 shadow-md ring-1 ring-slate-900/10"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/15 px-3 shadow-sm backdrop-blur-md">
                      <img
                        src="/logo.png?v=20261205"
                        alt=""
                        width={116}
                        height={28}
                        className="h-4 w-auto object-contain brightness-0 invert"
                      />
                    </div>
                  )}
                </div>

                {/* Orbiting agency capability nodes */}
                <div className="zp-cta-orbit pointer-events-none absolute inset-11 sm:inset-12">
                  {[
                    { icon: Compass, label: "Strategy", pos: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" },
                    { icon: Sparkles, label: "Creative", pos: "right-[6.7%] top-1/4 translate-x-1/2 -translate-y-1/2" },
                    { icon: Megaphone, label: "Campaigns", pos: "right-[6.7%] bottom-1/4 translate-x-1/2 translate-y-1/2" },
                    { icon: Users, label: "Creators", pos: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2" },
                    { icon: CheckCircle2, label: "Approvals", pos: "left-[6.7%] bottom-1/4 -translate-x-1/2 translate-y-1/2" },
                    { icon: Rocket, label: "Launch", pos: "left-[6.7%] top-1/4 -translate-x-1/2 -translate-y-1/2" },
                  ].map((node) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.label} className={`absolute ${node.pos}`}>
                        <div className="zp-cta-orbit-item flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-indigo-100 shadow-md backdrop-blur-md">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
