import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import guardianEchoLogo from "../assets/guardian-echo-logo.jpeg";
import Icon from "./Icon";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Technology", to: "/technology" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Brand() {
  return (
    <Link to="/" className="block shrink-0" aria-label="Guardian Echo home">
      <img
        src={guardianEchoLogo}
        alt="Guardian Echo"
        className="h-[54px] w-auto mix-blend-screen sm:h-[60px]"
      />
    </Link>
  );
}

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#061214]/82 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm transition ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-[#052022] transition hover:bg-cyan-200 md:inline-flex"
          >
            Get early access <Icon name="arrow" className="size-4" />
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-200 md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/[0.07] bg-[#061214] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm ${
                      isActive ? "bg-white/[0.07] text-cyan-300" : "text-slate-300"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="relative border-t border-white/[0.08] bg-[#040d0f]">
        <div className="footer-glow absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2" />
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_0.7fr_0.7fr] lg:px-10">
          <div>
            <Brand />
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
              Building intelligent systems for personal safety and media integrity.
            </p>
            <p className="mt-7 font-mono text-[10px] tracking-[0.16em] text-cyan-300/60 uppercase">
              Intelligence in service of trust
            </p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              {navItems.slice(1).map((item) => (
                <Link key={item.to} className="transition hover:text-white" to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="footer-label">Connect</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <a className="transition hover:text-white" href="mailto:admin@guardianecho.co.in">
                admin@guardianecho.co.in
              </a>
              <a className="transition hover:text-white" href="tel:+919187239294">
                +91 91872 39294
              </a>
              <Link className="transition hover:text-white" to="/contact">
                Research collaboration
              </Link>
              <a
                className="inline-flex items-center gap-2 transition hover:text-white"
                href="https://www.linkedin.com/company/guardianecho"
                target="_blank"
                rel="noreferrer"
              >
                GuardianEcho on LinkedIn
                <span className="text-[10px] font-semibold text-cyan-300">in</span>
              </a>
              <a className="transition hover:text-white" href="#privacy">
                Privacy policy
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06] px-5 py-5 text-center text-[11px] text-slate-600">
          © 2026 Guardian Echo. Every signal matters.
        </div>
      </footer>
    </div>
  );
}
