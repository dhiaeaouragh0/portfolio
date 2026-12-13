import { useEffect } from "react";
import { useLang } from "../i18n";

// Page title and description in the visitor's language. The static tags in
// index.html (French) are what link previews and search engines read.
export function SEO({ title, description }: { title?: string; description?: string }) {
  const { c } = useLang();
  const fullTitle = title ? `${title} | Aouragh Dhiaeddine` : c.meta.title;
  const desc = description || c.meta.description;

  useEffect(() => {
    document.title = fullTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
  }, [fullTitle, desc]);

  return null;
}
