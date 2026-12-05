import { Link } from "react-router";
import Icon from "../components/Icon";
import { products } from "../data/products";

export default function ProductsPage() {
  return (
    <>
      <section className="page-grid relative overflow-hidden pb-24 pt-40 sm:pb-32 sm:pt-48">
        <div className="glow glow-cyan -left-52 top-10" />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-4xl">
            <p className="eyebrow reveal-up">Products / 02</p>
            <h1 className="page-title reveal-up delay-1 mt-5">
              Two products. <span className="text-slate-500">One conviction:</span>
              <br />
              better signals lead to better decisions.
            </h1>
            <p className="section-copy reveal-up delay-2 mt-7 max-w-2xl">
              Consumer safety technology for individuals. Media-integrity intelligence for
              organizations. Both built to make critical evidence actionable.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="mx-auto grid max-w-[1400px] gap-6 px-5 sm:px-8 lg:px-10">
          {products.map((product, index) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className={`product-row product-row-${product.accent} group`}
            >
              <div className="product-row-index">0{index + 1}</div>
              <div className="product-row-visual">
                <div className="visual-rings" />
                <Icon name={product.icon} className="relative z-10 size-20 sm:size-28" />
              </div>
              <div className="relative z-10 py-8 sm:py-12">
                <span className="product-chip">{product.category}</span>
                <p className="mt-8 font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
                  {product.eyebrow}
                </p>
                <h2 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
                  {product.name}
                </h2>
                <p className="mt-4 text-lg font-medium text-slate-300">{product.tagline}</p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
                  {product.description}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                  Explore product
                  <Icon
                    name="arrow"
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
