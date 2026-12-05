import { Link } from "react-router";
import Icon, { type IconName } from "../components/Icon";
import { products } from "../data/products";

const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "pulse",
    title: "AI Scream Detection",
    text: "Audio intelligence recognizes potential distress while helping filter everyday noise.",
  },
  {
    icon: "send",
    title: "Instant SOS Alerts",
    text: "Configured emergency contacts receive relevant alerts when an emergency is confirmed.",
  },
  {
    icon: "location",
    title: "Live Location Sharing",
    text: "Relevant location information is shared during an active emergency workflow.",
  },
  {
    icon: "mic",
    title: "Voice Verification",
    text: "A two-step verification approach helps reduce incorrectly triggered alerts.",
  },
  {
    icon: "phone",
    title: "Manual SOS",
    text: "An alternative emergency trigger is ready when scream detection is not appropriate.",
  },
  {
    icon: "eye",
    title: "Background Monitoring",
    text: "Safety monitoring remains ready while users move through their everyday routines.",
  },
];

const steps: { number: string; icon: IconName; title: string; text: string }[] = [
  {
    number: "01",
    icon: "pulse",
    title: "Detect",
    text: "GuardianEcho identifies a possible distress scream when safety monitoring is enabled.",
  },
  {
    number: "02",
    icon: "mic",
    title: "Verify",
    text: "The detected audio is evaluated using the configured verification approach.",
  },
  {
    number: "03",
    icon: "send",
    title: "Respond",
    text: "If not cancelled, configured contacts receive the alert and relevant location information.",
  },
];

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:mr-[-1rem]">
      <div className="absolute inset-x-16 top-10 h-3/4 rounded-full bg-cyan-300/10 blur-[80px]" />
      <div className="relative mx-auto w-[280px] rounded-[3.2rem] border border-white/20 bg-[#0b1d20] p-2.5 shadow-[0_45px_100px_rgba(0,0,0,0.48)] sm:w-[310px]">
        <div className="phone-screen relative overflow-hidden rounded-[2.65rem] border border-white/[0.08] bg-[#071719] px-5 pb-6 pt-4">
          <div className="mx-auto mb-8 h-5 w-24 rounded-full bg-[#03090a]" />
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              Protected <span className="size-1.5 rounded-full bg-emerald-300" />
            </span>
          </div>
          <div className="mt-10 text-center">
            <div className="relative mx-auto grid size-36 place-items-center">
              <div className="absolute inset-0 rounded-full border border-cyan-300/10" />
              <div className="absolute inset-3 rounded-full border border-cyan-300/20" />
              <div className="absolute inset-6 rounded-full bg-cyan-300/[0.08] shadow-[0_0_45px_rgba(34,211,238,0.15)]" />
              <div className="sound-wave relative z-10 flex h-12 items-center gap-1">
                {[18, 31, 45, 27, 39, 22, 35, 17].map((height, index) => (
                  <span
                    key={index}
                    className="w-[3px] rounded-full bg-cyan-300"
                    style={{ height, animationDelay: `${index * 90}ms` }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-6 text-lg font-semibold">Guardian is active</p>
            <p className="mt-1 text-xs text-slate-400">Listening for signs of distress</p>
          </div>
          <div className="mt-9 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300">
                  <Icon name="shield" className="size-[18px]" />
                </span>
                <div>
                  <p className="text-xs font-medium">Protection status</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">All systems ready</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-300/10 px-2 py-1 text-[9px] font-medium text-emerald-300">
                ACTIVE
              </span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3">
              <Icon name="location" className="size-4 text-cyan-300" />
              <p className="mt-3 text-[10px] text-slate-500">Location</p>
              <p className="mt-0.5 text-xs">Enabled</p>
            </div>
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3">
              <Icon name="users" className="size-4 text-cyan-300" />
              <p className="mt-3 text-[10px] text-slate-500">Safety circle</p>
              <p className="mt-0.5 text-xs">4 people</p>
            </div>
          </div>
        </div>
      </div>
      <div className="float-card absolute -left-1 top-24 hidden w-48 rounded-2xl border border-white/10 bg-[#0b1b1e]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:block">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-cyan-300/10 text-cyan-300">
            <Icon name="pulse" className="size-[18px]" />
          </span>
          <div>
            <p className="text-xs font-medium">AI confidence</p>
            <p className="text-[10px] text-slate-500">Adaptive detection</p>
          </div>
        </div>
      </div>
      <div className="float-card-delay absolute -right-1 bottom-24 hidden w-52 rounded-2xl border border-white/10 bg-[#0b1b1e]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:block">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300">
            <Icon name="check" className="size-[18px]" />
          </span>
          <div>
            <p className="text-xs font-medium">Safety circle ready</p>
            <p className="text-[10px] text-slate-500">Contacts configured</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[860px] pt-36 sm:pt-44">
        <div className="hero-grid absolute inset-0 -z-20 opacity-60" />
        <div className="absolute left-[-12rem] top-20 -z-10 size-[36rem] rounded-full bg-cyan-400/10 blur-[120px]" />
        <div className="absolute right-[-10rem] top-20 -z-10 size-[34rem] rounded-full bg-emerald-300/[0.08] blur-[130px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3.5 py-2 text-xs font-medium tracking-[0.08em] text-cyan-200 uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-300 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan-300" />
              </span>
              Intelligent safety, always listening
            </div>
            <h1 className="max-w-3xl text-5xl leading-[0.98] font-semibold tracking-[-0.055em] text-balance sm:text-6xl lg:text-[76px]">
              Your voice can be your <span className="text-gradient">strongest signal.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
              AI-powered emergency detection that recognizes distress, verifies threats, and
              activates an instant safety response.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="mailto:admin@guardianecho.co.in?subject=Guardian%20Echo%20Early%20Access"
                className="button-primary group"
              >
                <Icon name="phone" className="size-[18px]" />
                Download app
                <Icon
                  name="arrow"
                  className="size-[18px] transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <Link to="/products/guardianecho" className="button-secondary">
                Explore GuardianEcho
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-medium text-slate-300 transition hover:text-white"
              >
                <span className="grid size-7 place-items-center rounded-full border border-white/20">
                  <Icon name="play" className="ml-0.5 size-3.5" />
                </span>
                View products
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-slate-400">
              {["Privacy-minded", "Intelligent verification", "Human-centered"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="grid size-4 place-items-center rounded-full bg-emerald-300/10 text-emerald-300">
                    <Icon name="check" className="size-3" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <PhoneMockup />
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Protection without friction</p>
            <h2 className="section-title mt-4">
              Quietly monitoring. <span className="text-slate-500">Ready when it matters.</span>
            </h2>
            <p className="section-copy mt-5">
              GuardianEcho combines responsible AI with a human-centered response system—designed to
              act fast without taking away user control.
            </p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group bg-[#081719] p-7 transition duration-300 hover:bg-[#0b1d20] sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.06] text-cyan-300 transition group-hover:border-cyan-300/20 group-hover:bg-cyan-300/10">
                  <Icon name={feature.icon} className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Our products</p>
            <h2 className="section-title mt-4">Intelligence built for critical moments.</h2>
            <p className="section-copy mt-5">
              Personal safety for the public. Explainable media-integrity intelligence for
              enterprise teams.
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#081719] p-7 transition hover:border-cyan-300/20 hover:bg-[#0b1d20] sm:p-9"
              >
                <div className="absolute -right-20 -top-20 size-56 rounded-full bg-cyan-300/[0.05] blur-[60px]" />
                <div className="relative">
                  <span className="grid size-12 place-items-center rounded-2xl bg-cyan-300/[0.07] text-cyan-300">
                    <Icon name={product.icon} className="size-6" />
                  </span>
                  <p className="mt-10 text-xs font-medium text-cyan-300">{product.category}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{product.name}</h3>
                  <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">
                    {product.description}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold">
                    View product{" "}
                    <Icon
                      name="arrow"
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#081719] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How GuardianEcho responds</p>
            <h2 className="section-title mt-4">Three steps. One seamless safety loop.</h2>
          </div>
          <div className="relative mt-16 grid gap-5 lg:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-16 hidden border-t border-dashed border-cyan-300/20 lg:block" />
            {steps.map((step) => (
              <article
                key={step.title}
                className="relative rounded-3xl border border-white/[0.08] bg-[#061214] p-7 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-cyan-300/15 bg-[#0a2123] text-cyan-300">
                    <Icon name={step.icon} className="size-6" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.15em] text-slate-600">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-9 text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-[#0a2022] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute left-1/2 top-[-12rem] size-[28rem] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-[100px]" />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow">Explore Guardian Echo</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Technology for safer, more trusted decisions.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300">
              Discover GuardianEcho for personal safety and AXONROME for enterprise media-integrity
              assessment.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/products" className="button-primary">
                View products <Icon name="arrow" className="size-4" />
              </Link>
              <Link to="/contact" className="button-secondary">
                Contact our team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
