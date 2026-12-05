import Icon, { type IconName } from "../components/Icon";

type TechnologySection = {
  number: string;
  title: string;
  icon: IconName;
  paragraphs: string[];
  bullets?: string[];
};

const technologySections: TechnologySection[] = [
  {
    number: "01",
    title: "Artificial Intelligence",
    icon: "fingerprint",
    paragraphs: [
      "We explore AI-based approaches to identify patterns in audio signals and distinguish potential distress sounds from everyday environmental sounds.",
      "Our approach focuses on developing models that can analyse complex audio inputs rather than relying on simple volume thresholds.",
    ],
  },
  {
    number: "02",
    title: "Audio Signal Processing",
    icon: "wave",
    paragraphs: [
      "Audio signals contain valuable information beyond their audible characteristics.",
      "We use signal-processing techniques to prepare and analyse audio data. These techniques help transform raw audio into structured representations suitable for machine learning.",
    ],
    bullets: [
      "Mel-Frequency Cepstral Coefficients (MFCCs)",
      "Log-Mel Spectrograms",
      "Frequency-domain analysis",
      "Audio normalization and preprocessing",
      "Time-window-based signal analysis",
    ],
  },
  {
    number: "03",
    title: "Machine Learning & Deep Learning",
    icon: "database",
    paragraphs: [
      "We explore machine learning approaches for audio classification and pattern recognition.",
      "The objective is to develop models capable of identifying potential distress patterns while evaluating false detections and missed detections.",
    ],
    bullets: [
      "Convolutional Neural Networks (CNN)",
      "Recurrent neural network architectures",
      "Support Vector Machines",
      "Random Forest classifiers",
      "Feature-based audio classification",
    ],
  },
  {
    number: "04",
    title: "Intelligent Verification",
    icon: "check",
    paragraphs: [
      "A single detection should not automatically be treated as a confirmed emergency.",
      "Our proposed verification approach combines configurable detection sensitivity with a prerecorded voice reference to help reduce false alerts. The system also incorporates an alert cancellation window before initiating the emergency response workflow.",
    ],
  },
  {
    number: "05",
    title: "Automated Emergency Communication",
    icon: "send",
    paragraphs: [
      "Technology becomes meaningful when analysis can support action.",
      "Our proposed emergency response architecture connects detection and verification with configured emergency communication channels.",
    ],
    bullets: [
      "Emergency contact notifications",
      "Relevant location sharing",
      "SMS and call-based communication",
      "Manual emergency activation",
      "Priority-based alert delivery",
    ],
  },
  {
    number: "06",
    title: "Continuous Research & Development",
    icon: "scan",
    paragraphs: [
      "We believe reliable AI systems require continuous experimentation and validation.",
      "Our research evaluates performance, robustness and the variations found across different sounds and environments.",
    ],
    bullets: [
      "Improving audio classification",
      "Studying variations in distress and environmental sounds",
      "Evaluating model precision and recall",
      "Reducing false positives and false negatives",
      "Improving robustness across different audio conditions",
    ],
  },
];

export default function TechnologyPage() {
  return (
    <>
      <section className="page-grid relative overflow-hidden pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className="glow glow-cyan -right-52 top-0" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow reveal-up">Our technology</p>
              <h1 className="page-title reveal-up delay-1 mt-5">
                Intelligence That Understands{" "}
                <span className="text-gradient">More Than Signals.</span>
              </h1>
            </div>
            <div className="reveal-up delay-2 space-y-4 text-sm leading-7 text-slate-400">
              <p>
                At GuardianEcho, we explore the potential of artificial intelligence, audio signal
                processing and intelligent automation to address complex real-world safety
                challenges.
              </p>
              <p>
                Our technological approach combines signal analysis, machine learning and automated
                communication workflows to develop systems that can recognize potential distress
                situations and support timely emergency responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#081719] p-7 sm:p-12">
            <div className="absolute -right-24 -top-24 size-72 rounded-full bg-cyan-300/[0.07] blur-[70px]" />
            <div className="relative grid gap-8 sm:grid-cols-3">
              {[
                ["Analyse", "Complex audio inputs"],
                ["Verify", "Potential distress patterns"],
                ["Respond", "Emergency communication"],
              ].map(([title, text], index) => (
                <div key={title} className="border-l border-cyan-300/20 pl-5">
                  <span className="font-mono text-[10px] text-cyan-300">0{index + 1}</span>
                  <h2 className="mt-5 text-xl font-semibold">{title}</h2>
                  <p className="mt-2 text-sm text-slate-500">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Research and engineering</p>
            <h2 className="section-title mt-4">The technology behind the response.</h2>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {technologySections.map((section) => (
              <article
                key={section.number}
                className="rounded-3xl border border-white/[0.08] bg-[#081719] p-7 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.06] text-cyan-300">
                    <Icon name={section.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.14em] text-slate-600">
                    {section.number}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em]">{section.title}</h3>
                <div className="mt-5 space-y-3 text-sm leading-7 text-slate-400">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-6 space-y-3 border-t border-white/[0.07] pt-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan-300" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-[#0a2022] p-8 sm:p-14">
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-cyan-300/[0.07] blur-[70px]" />
          <div className="relative max-w-4xl">
            <p className="eyebrow">Our technology philosophy</p>
            <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-5xl">
              Technology should not simply generate predictions.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              It should provide meaningful information that can support responsible decisions.
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400">
              At GuardianEcho, our focus is on developing intelligent systems with purpose,
              transparency and practical relevance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
