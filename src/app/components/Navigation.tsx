import { Link, NavLink } from "react-router";
import { useLang } from "../i18n";

export function Navigation() {
  const { c, lang, setLang } = useLang();
  const other = lang === "fr" ? "en" : "fr";
  return (
    <header className="in top">
      <Link to="/">Dhiaeddine Aouragh</Link>
      <nav>
        <NavLink to="/projects">{c.nav.projects}</NavLink>
        <NavLink to="/skills">{c.nav.skills}</NavLink>
        <NavLink to="/about">{c.nav.about}</NavLink>
        <NavLink to="/contact">{c.nav.contact}</NavLink>
      </nav>
      <button type="button" lang={other} onClick={() => setLang(other)}>
        {other === "fr" ? "Français" : "English"}
      </button>
    </header>
  );
}
