import { Link } from "react-router";
import { Github, Mail, MessageCircle } from "lucide-react";
import { useLang } from "../i18n";
import { CONTACT } from "../content";
import { Logo } from "./Navigation";

export function Footer() {
  const { c } = useLang();
  const links = [
    { name: c.nav.projects, path: "/projects" },
    { name: c.nav.skills, path: "/skills" },
    { name: c.nav.about, path: "/about" },
    { name: c.nav.contact, path: "/contact" },
  ];
  const social = [
    { icon: Mail, href: `mailto:${CONTACT.email}`, label: CONTACT.email },
    { icon: MessageCircle, href: CONTACT.whatsapp, label: "WhatsApp" },
    { icon: Github, href: CONTACT.github, label: "GitHub" },
  ];

  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500">{c.footer.tagline}</p>
        </div>
        <ul className="space-y-2 text-sm">
          {links.map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="text-zinc-400 transition hover:text-white">
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2 text-sm">
          {social.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
              >
                <s.icon size={16} /> {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="border-t border-white/5 py-6 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} Aouragh Dhiaeddine. {c.footer.rights}
      </p>
    </footer>
  );
}
