import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "../i18n";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="Aouragh Dhiaeddine">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 font-display text-sm font-bold text-white">
        AD
      </span>
      <span className="font-display text-[15px] font-semibold leading-tight text-white">
        Aouragh <span className="text-violet-400">Dhiaeddine</span>
      </span>
    </Link>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-lg border border-white/10 p-0.5 text-xs font-semibold" role="group" aria-label="Language">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-md px-2.5 py-1 uppercase transition ${lang === l ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Navigation() {
  const { c } = useLang();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const items = [
    { name: c.nav.home, path: "/" },
    { name: c.nav.projects, path: "/projects" },
    { name: c.nav.skills, path: "/skills" },
    { name: c.nav.about, path: "/about" },
  ];

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled || open ? "border-white/10 bg-[#0a0a0f]/85 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {items.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? "text-white" : "text-zinc-400 hover:text-white"}`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {item.name}
                  {isActive && (
                    <motion.span layoutId="nav-active" className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded bg-violet-400" />
                  )}
                </span>
              )}
            </NavLink>
          ))}
          <div className="ms-3 flex items-center gap-3">
            <LangSwitch />
            <Link
              to="/contact"
              className="rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              {c.nav.hire}
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LangSwitch />
          <button className="text-white" onClick={() => setOpen(!open)} aria-label={c.nav.menu} aria-expanded={open}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {[...items, { name: c.nav.contact, path: "/contact" }].map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-base font-medium ${isActive ? "bg-white/5 text-white" : "text-zinc-400"}`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
