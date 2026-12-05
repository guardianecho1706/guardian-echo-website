import { Link } from "react-router";
import Icon from "../components/Icon";

export default function NotFoundPage() {
  return (
    <section className="page-grid grid min-h-[80vh] place-items-center px-5 pt-20 text-center">
      <div>
        <p className="font-mono text-sm tracking-[0.2em] text-cyan-300">404 / SIGNAL LOST</p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.05em]">Page not found.</h1>
        <p className="mt-4 text-slate-400">The route you are looking for does not exist.</p>
        <Link to="/" className="button-primary mt-8">
          Return home <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
