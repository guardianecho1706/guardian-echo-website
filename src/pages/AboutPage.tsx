import { Link } from "react-router";
import Icon, { type IconName } from "../components/Icon";

const approaches: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "fingerprint",
    title: "Purpose-Driven Innovation",
    text: "We begin by identifying real-world problems and developing technology around meaningful solutions.",
  },
  {
    icon: "scan",
    title: "Research Before Assumptions",
    text: "We believe in continuous research, experimentation and validation before making technological claims.",
  },
  {
    icon: "users",
    title: "Responsible AI",
    text: "We emphasize transparency, responsible development and the importance of human judgement in AI-assisted decisions.",
  },
  {
    icon: "pulse",
    title: "Continuous Innovation",
    text: "We continuously explore emerging technologies and improve our solutions through experimentation, testing and development.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-grid relative overflow-hidden pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className="glow glow-cyan -left-52 top-10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow reveal-up">About GuardianEcho</p>
          <h1 className="page-title reveal-up delay-1 mt-5 max-w-4xl">
            Building Technology <span className="text-gradient">With a Purpose.</span>
          </h1>
          <p className="section-copy reveal-up delay-2 mt-7 max-w-3xl">
            GuardianEcho is a Bengaluru-based technology startup focused on developing intelligent
            solutions that address real-world challenges through innovation and artificial
            intelligence.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="about-mark">
            <div className="about-mark-orbit" />
            <Icon name="shield" className="relative z-10 size-24 text-cyan-300" />
          </div>
          <div className="rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-7 sm:p-12">
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-5 text-3xl leading-tight font-semibold tracking-[-0.04em] sm:text-4xl">
              Innovation connected to real-world impact.
            </h2>
            <div className="mt-8 space-y-5 text-sm leading-7 text-slate-400">
              <p>
                Founded by <strong className="font-semibold text-white">Ananya M</strong> and{" "}
                <strong className="font-semibold text-white">Abhishek V</strong>, GuardianEcho was
                established with a vision of using emerging technologies to create solutions that
                contribute to a safer, smarter and more responsible digital world.
              </p>
              <p>
                Our work focuses on two important areas: personal safety and digital media
                integrity. We aim to develop technology that does more than process
                information—technology that can recognize critical situations, analyse complex
                signals and support better-informed decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018] py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="section-title mt-4">It began with one important question.</h2>
          </div>
          <div>
            <blockquote className="border-l-2 border-cyan-300 pl-6 text-2xl leading-relaxed font-medium tracking-[-0.025em] text-white sm:text-3xl">
              “What if technology could recognize a situation where someone needs help, even when
              they cannot ask for it?”
            </blockquote>
            <div className="mt-9 space-y-5 text-sm leading-7 text-slate-400">
              <p>
                This idea became the foundation of our personal safety initiative, which focuses on
                intelligent audio analysis and automated emergency response.
              </p>
              <p>
                As our vision evolved, we expanded our technology interests into digital media
                integrity, exploring how artificial intelligence and forensic analysis can help
                identify signs of manipulated audio and video content.
              </p>
              <p>
                Today, GuardianEcho represents our commitment to building technology that addresses
                meaningful challenges in both physical safety and the digital world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/[0.08] bg-[#081719] p-7 sm:p-10">
            <span className="grid size-12 place-items-center rounded-2xl bg-cyan-300/[0.07] text-cyan-300">
              <Icon name="send" className="size-5" />
            </span>
            <p className="eyebrow mt-10">Our mission</p>
            <p className="mt-5 text-xl leading-8 font-medium text-slate-200">
              To develop intelligent, reliable and responsible technology that addresses real-world
              safety and digital trust challenges, making advanced technological solutions more
              meaningful and accessible.
            </p>
          </article>
          <article className="rounded-3xl border border-white/[0.08] bg-[#081719] p-7 sm:p-10">
            <span className="grid size-12 place-items-center rounded-2xl bg-cyan-300/[0.07] text-cyan-300">
              <Icon name="eye" className="size-5" />
            </span>
            <p className="eyebrow mt-10">Our vision</p>
            <p className="mt-5 text-xl leading-8 font-medium text-slate-200">
              To build a technology-driven future where innovation strengthens personal safety,
              improves digital trust and creates a positive impact on society.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#081719] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Our approach</p>
            <h2 className="section-title mt-4">Research-led. Responsible by design.</h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2">
            {approaches.map((approach) => (
              <article key={approach.title} className="bg-[#061214] p-7 sm:p-9">
                <Icon name={approach.icon} className="size-5 text-cyan-300" />
                <h3 className="mt-8 text-xl font-semibold">{approach.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{approach.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Our founders</p>
              <h2 className="section-title mt-4">Led by a shared vision.</h2>
              <p className="section-copy mt-6">
                Together, the founders lead GuardianEcho&apos;s vision of developing intelligent
                technology solutions that connect innovation with real-world impact.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Ananya M", "Co-Founder", "https://www.linkedin.com/in/ananya-m-rao"],
                ["Abhishek V", "Co-Founder", "https://www.linkedin.com/in/abhishek-v"],
              ].map(([name, role, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-cyan-300/10 text-cyan-300">
                      <Icon name="users" className="size-5" />
                    </span>
                    <span className="grid size-8 place-items-center rounded-full border border-white/10 text-[10px] font-semibold text-slate-400">
                      in
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">{name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{role}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-cyan-300">
                    View LinkedIn <Icon name="arrow" className="size-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-14 flex flex-col gap-6 rounded-3xl border border-cyan-300/15 bg-[#0a2022] p-7 sm:flex-row sm:items-center sm:p-10">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-300">
              <Icon name="location" className="size-6" />
            </span>
            <div>
              <p className="eyebrow">Where we are based</p>
              <h3 className="mt-2 text-xl font-semibold">Bengaluru, Karnataka, India</h3>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-400">
                Operating from Bengaluru, one of India&apos;s major technology and innovation hubs,
                GuardianEcho is building its foundation around research, engineering and
                technology-driven product development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-cyan-300/15 bg-[#0a2022] p-8 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow">Work with us</p>
              <h2 className="section-title mt-4 max-w-3xl">
                Research, enterprise and product conversations are welcome.
              </h2>
            </div>
            <Link to="/contact" className="button-primary">
              Start a conversation <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
