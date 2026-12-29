import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Pill,
  Receipt,
  Video,
  Package,
  MessageCircle,
  Clock,
  MapPin,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { GetStarted } from "@/components/GetStarted";
import { ButtonLink } from "@/components/ui/Button";
import { CategoryCard } from "@/components/marketing/CategoryCard";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { StateChecker } from "@/components/marketing/StateChecker";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FaqList } from "@/components/marketing/Faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { categories, startingPrice } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { faqs } from "@/lib/faq";
import { faqSchema } from "@/lib/seo";
import { states } from "@/lib/states";

/** One headline product per category for the pricing snapshot. */
const featured = categories.map((c) => {
  const product = c.products.find((p) => p.popular) ?? c.products[0];
  return {
    category: c.name,
    href: `/treatments/${c.slug}`,
    name: product.name,
    price: startingPrice(product),
    multi: product.variants.length > 1,
  };
});

const homeFaqs = [
  faqs.find((f) => f.q === "Which states do you serve?"),
  ...faqs.filter((f) => f.q !== "Which states do you serve?").slice(0, 5),
].filter((f): f is (typeof faqs)[number] => Boolean(f));

const whyOnline = [
  {
    icon: Clock,
    title: "No waiting rooms",
    body: "Start from your couch in about two minutes. No office, no commute.",
  },
  {
    icon: Video,
    title: "Video visits",
    body: "Meet a provider licensed in your state, on your schedule.",
  },
  {
    icon: Package,
    title: "Discreet delivery",
    body: "Plain packaging from a licensed U.S. pharmacy, straight to your door.",
  },
  {
    icon: MessageCircle,
    title: "Ongoing care",
    body: "Check-ins, refills, and dose changes are all handled online.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* ============ HERO: one message, one button ============ */}
      <section className="hero-mesh grain relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-24 top-0 size-[520px] rounded-full bg-brand-500/20 blur-[120px]" />
          <div className="absolute -left-40 bottom-0 size-[460px] rounded-full bg-brand-700/20 blur-[120px]" />
        </div>

        <Container className="relative">
          <div className="grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <span className="animate-rise inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-200 backdrop-blur">
                <MapPin className="size-3.5 text-brand-400" />
                Online clinic for men in {states.map((s) => s.abbr).join(" · ")}
              </span>

              <h1 className="animate-rise rise-1 mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl">
                Men&apos;s health care,
                <span className="mt-1 block text-gradient-glow">done online.</span>
              </h1>

              <p className="animate-rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
                Testosterone, ED, hair loss, weight loss, and recovery care from
                licensed providers. Answer a few questions, meet your provider by
                video, and get treatment delivered if it&apos;s right for you.
              </p>

              <div className="animate-rise rise-3 mt-9">
                <GetStarted size="lg" label="Start your online visit" />
                <p className="mt-3 text-sm text-ink-400">
                  Takes about 2 minutes. No office visit needed.
                </p>
              </div>

              <ul className="animate-rise rise-4 mt-9 grid gap-3 text-sm text-ink-300 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, text: "Providers licensed in your state" },
                  { icon: Pill, text: "Filled by licensed U.S. pharmacies" },
                  { icon: Receipt, text: "Clear prices, shown upfront" },
                ].map((t) => (
                  <li key={t.text} className="flex items-start gap-2">
                    <t.icon className="mt-0.5 size-4 shrink-0 text-brand-400" />
                    {t.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-rise rise-5 relative mx-auto w-full max-w-md">
              <div className="ring-gradient overflow-hidden rounded-[2rem] bg-white/5 p-2 shadow-2xl backdrop-blur">
                <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-ink-950">
                  <Image
                    src="/images/products/meds/testosterone-cypionate.webp"
                    alt="TRT Boost testosterone treatment"
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-cover"
                  />
                </div>
              </div>
              <Link
                href="/treatments/trt"
                className="group absolute -bottom-4 right-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-950/85 px-4 py-3 shadow-xl backdrop-blur transition-colors hover:border-brand-400/50"
              >
                <span>
                  <span className="block text-[11px] uppercase tracking-wide text-ink-400">
                    Testosterone therapy
                  </span>
                  <span className="block text-sm font-bold text-white">
                    from {formatPrice(99)}
                    <span className="font-medium text-ink-400">/mo</span>
                  </span>
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-500 text-ink-950 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ PICK A TREATMENT ============ */}
      <section id="treatments" className="scroll-mt-24 bg-white">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Step 1"
              title="What would you like help with?"
              subtitle="Pick a treatment to see options and prices, or just start your visit and your provider will guide you."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60}>
                <CategoryCard category={c} />
              </Reveal>
            ))}
            <Reveal delay={categories.length * 60}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-8 text-center">
                <p className="text-lg font-bold text-ink-900">Not sure where to start?</p>
                <p className="mt-2 text-[15px] text-ink-500">
                  Tell us what&apos;s going on and a provider will recommend a plan.
                </p>
                <div className="mt-6 flex justify-center">
                  <GetStarted label="Start your visit" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="scroll-mt-24 bg-ink-50/60">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Four simple steps, all online"
              subtitle="Everything happens from your phone or computer. You'll never need to visit an office."
            />
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <HowItWorks />
          </Reveal>
          <div className="mt-12 text-center">
            <GetStarted label="Start your online visit" size="lg" />
          </div>
        </Container>
      </section>

      {/* ============ PRICING SNAPSHOT ============ */}
      <section id="pricing" className="scroll-mt-24 bg-white">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="Simple, upfront pricing"
              subtitle="You'll know the price before you start. No insurance needed."
            />
          </Reveal>
          <Reveal delay={120} className="mx-auto mt-12 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-ink-100 shadow-[var(--shadow-card)]">
              <ul className="divide-y divide-ink-100">
                {featured.map((f) => (
                  <li key={f.href}>
                    <Link
                      href={f.href}
                      className="group flex items-center justify-between gap-4 bg-white px-6 py-5 transition-colors hover:bg-brand-50/40"
                    >
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-ink-400">
                          {f.category}
                        </span>
                        <span className="mt-0.5 block font-semibold text-ink-900">
                          {f.name}
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="text-right">
                          <span className="block text-xs text-ink-400">
                            {f.multi ? "from" : "per fill"}
                          </span>
                          <span className="block text-lg font-bold text-ink-900">
                            {formatPrice(f.price)}
                          </span>
                        </span>
                        <ArrowRight className="size-4 text-ink-300 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-center text-sm text-ink-500">
              Prices are per fill. The provider visit and any lab work are
              separate. Prescription required.
            </p>
            <div className="mt-6 text-center">
              <ButtonLink href="/pricing" variant="ghost">
                See all prices
                <ArrowRight className="size-4" />
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============ WHY ONLINE ============ */}
      <section className="bg-ink-50/60">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="Online only"
              title="A clinic that fits in your pocket"
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyOnline.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-ink-100 bg-white p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <w.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink-900">{w.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-ink-500">
                    {w.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============ WHERE WE SERVE ============ */}
      <section id="where-we-serve" className="scroll-mt-24 bg-white">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <StateChecker />
          </Reveal>
        </Container>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="scroll-mt-24 bg-ink-50/60">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
          </Reveal>
          <Reveal delay={120} className="mt-12">
            <FaqList items={homeFaqs} />
          </Reveal>
          <p className="mt-8 text-center text-sm text-ink-500">
            More questions?{" "}
            <Link href="/faq" className="font-semibold text-brand-700 hover:underline">
              See all FAQs
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
              contact us
            </Link>
            .
          </p>
        </Container>
      </section>

      <CtaBand
        title="Ready to get started?"
        subtitle="Answer a few questions and book a video visit with a licensed provider. It takes about 2 minutes."
      />

      <section className="bg-white pb-10">
        <Container>
          <p className="flex items-center justify-center gap-2 text-center text-xs text-ink-400">
            <Check className="size-3.5 text-brand-600" />
            All treatments require a prescription. A licensed provider decides
            whether treatment is appropriate for you.
          </p>
        </Container>
      </section>
    </>
  );
}
