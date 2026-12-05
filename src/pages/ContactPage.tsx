import { useState, type FormEvent } from "react";
import Icon from "../components/Icon";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const company = String(data.get("company") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Guardian Echo enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || "Not provided"}\n\n${message}`,
    );
    setSent(true);
    window.location.href = `mailto:admin@guardianecho.co.in?subject=${subject}&body=${body}`;
  }

  return (
    <section className="page-grid relative min-h-screen overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div className="glow glow-cyan -left-52 top-10" />
      <div className="glow glow-violet -right-60 bottom-0" />
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="eyebrow reveal-up">Contact</p>
          <h1 className="page-title reveal-up delay-1 mt-5">Let’s build something that matters.</h1>
          <p className="section-copy reveal-up delay-2 mt-7">
            Talk to us about GuardianEcho, AXONROME, research collaboration or enterprise
            opportunities.
          </p>
          <div className="mt-12 space-y-4">
            <a href="mailto:admin@guardianecho.co.in" className="contact-line group">
              <span className="contact-icon">
                <Icon name="send" className="size-5" />
              </span>
              <span>
                <small>Email</small>
                admin@guardianecho.co.in
              </span>
              <Icon
                name="arrow"
                className="ml-auto size-4 text-white/20 group-hover:text-cyan-300"
              />
            </a>
            <a href="tel:+919187239294" className="contact-line group">
              <span className="contact-icon">
                <Icon name="phone" className="size-5" />
              </span>
              <span>
                <small>Phone</small>
                +91 91872 39294
              </span>
              <Icon
                name="arrow"
                className="ml-auto size-4 text-white/20 group-hover:text-cyan-300"
              />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form reveal-up delay-2">
          <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
            <p className="text-lg font-semibold">Tell us what you are exploring</p>
            <span className="size-2 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="field">
              <span>Your name</span>
              <input name="name" required placeholder="Full name" />
            </label>
            <label className="field">
              <span>Work email</span>
              <input name="email" type="email" required placeholder="you@company.com" />
            </label>
          </div>
          <label className="field mt-6">
            <span>Company / organization</span>
            <input name="company" placeholder="Organization name" />
          </label>
          <label className="field mt-6">
            <span>What would you like to discuss?</span>
            <select name="topic" defaultValue="GuardianEcho">
              <option>GuardianEcho</option>
              <option>AXONROME</option>
              <option>Research collaboration</option>
              <option>General enquiry</option>
            </select>
          </label>
          <label className="field mt-6">
            <span>Message</span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="A few details about your enquiry..."
            />
          </label>
          <button type="submit" className="button-primary mt-8">
            {sent ? "Opening your email app" : "Send enquiry"}
            <Icon name="arrow" className="size-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
