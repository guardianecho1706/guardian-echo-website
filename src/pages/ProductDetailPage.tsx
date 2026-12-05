import { Link, Navigate, useParams } from "react-router";
import Icon from "../components/Icon";
import { getProduct } from "../data/products";

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProduct(productId);

  if (!product) return <Navigate to="/products" replace />;

  const isAxonrome = product.id === "axonrome";

  return (
    <div className={`product-detail theme-${product.accent}`}>
      <section className="page-grid relative overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className={`glow ${isAxonrome ? "glow-violet" : "glow-cyan"} -right-48 top-10`} />
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:px-10">
          <div className="relative z-10">
            <Link
              to="/products"
              className="mb-10 inline-flex items-center gap-2 text-xs text-slate-500 transition hover:text-white"
            >
              <Icon name="arrow" className="size-4 rotate-180" /> All products
            </Link>
            <p className="eyebrow reveal-up">{product.eyebrow}</p>
            <h1 className="page-title reveal-up delay-1 mt-5">{product.name}</h1>
            <p className="reveal-up delay-2 mt-5 text-xl font-medium text-slate-300 sm:text-2xl">
              {product.tagline}
            </p>
            <p className="section-copy reveal-up delay-2 mt-7">{product.description}</p>
            <div className="reveal-up delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" className="button-primary">
                {isAxonrome ? "Request enterprise briefing" : "Get early access"}
                <Icon name="arrow" className="size-4" />
              </Link>
              <a href="mailto:admin@guardianecho.co.in" className="button-secondary">
                Talk to our team
              </a>
            </div>
          </div>
          <div className="product-hero-visual reveal-scale delay-1">
            <div className="product-hero-rings" />
            <Icon name={product.icon} className="relative z-10 size-28 sm:size-36" />
            <span className="hero-data hero-data-one">
              {isAxonrome ? "EVIDENCE / 07 LAYERS" : "MONITOR / ACTIVE"}
            </span>
            <span className="hero-data hero-data-two">
              {isAxonrome ? "TRACE / EXPLAIN" : "VERIFY / RESPOND"}
            </span>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="eyebrow">Core capabilities</p>
            <h2 className="section-title mt-4">Designed for the moments when clarity matters.</h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <article key={feature.title} className="feature-cell group">
                <div className="flex items-center justify-between">
                  <span className="feature-icon">
                    <Icon name={feature.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[9px] text-slate-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="eyebrow">System workflow</p>
              <h2 className="section-title mt-4">How {product.name} works.</h2>
              <p className="section-copy mt-6">
                A structured path turns raw signals into a response that people can understand and
                act on.
              </p>
            </div>
            <div className="process-list">
              {product.process.map((step, index) => (
                <div key={step} className="process-step">
                  <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{step}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {product.processDescription[index]}
                    </p>
                  </div>
                  {index < product.process.length - 1 && (
                    <Icon name="arrow" className="ml-auto hidden size-5 text-white/20 sm:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#081719] py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="eyebrow">{product.audiencesTitle}</p>
            <h2 className="section-title mt-4">
              {isAxonrome ? "Built for high-trust decisions." : "Protection that moves with you."}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {product.audiences.map((audience) => (
              <div key={audience} className="audience-card">
                <Icon name="check" className="mt-0.5 size-4 shrink-0 text-cyan-300" />
                <span>{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {product.differentiators && (
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="rounded-[2rem] border border-violet-300/15 bg-violet-300/[0.035] p-7 sm:p-12">
              <p className="eyebrow">Why it is different</p>
              <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {product.differentiators.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 border-t border-white/[0.09] pt-4 text-sm leading-6 text-slate-300"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-300" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="vision-panel mx-auto max-w-[1400px]">
          <p className="eyebrow">Our vision</p>
          <blockquote className="mt-6 max-w-5xl text-3xl leading-tight font-medium tracking-[-0.04em] text-balance sm:text-5xl">
            “{product.vision}”
          </blockquote>
          <Link to="/contact" className="button-primary mt-10">
            Build the future with us <Icon name="arrow" className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
