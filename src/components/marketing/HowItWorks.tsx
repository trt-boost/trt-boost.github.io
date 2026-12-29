import { ClipboardList, FlaskConical, Stethoscope, Truck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Answer a few questions",
    body: "Tell us what you'd like help with. It takes about two minutes on your phone or computer.",
  },
  {
    icon: FlaskConical,
    title: "Get your labs",
    body: "Already have recent bloodwork? Send it over. If not, we'll help you get tested near you.",
  },
  {
    icon: Stethoscope,
    title: "Meet your provider online",
    body: "A provider licensed in your state reviews your results by video and builds a plan if treatment is right for you.",
  },
  {
    icon: Truck,
    title: "Treatment at your door",
    body: "Your prescription ships discreetly from a licensed U.S. pharmacy, with check-ins and refills handled online.",
  },
];

export function HowItWorks({ withNumbers = true }: { withNumbers?: boolean }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <div
          key={step.title}
          className="relative rounded-2xl border border-ink-100 bg-white p-7 shadow-[var(--shadow-card)]"
        >
          {withNumbers && (
            <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-ink-100">
              {i + 1}
            </span>
          )}
          <span className="inline-flex size-12 items-center justify-center rounded-xl bg-ink-900 text-brand-400">
            <step.icon className="size-6" />
          </span>
          <h3 className="mt-5 text-xl font-bold text-ink-900">{step.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-500">
            {step.body}
          </p>
        </div>
      ))}
    </div>
  );
}
