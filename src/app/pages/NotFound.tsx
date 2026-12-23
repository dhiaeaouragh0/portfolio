import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { PageHeader } from "../components/Kit";
import { useLang } from "../i18n";

export default function NotFound() {
  const { c } = useLang();
  return (
    <>
      <SEO title={c.notFound.title} />
      <PageHeader title={c.notFound.title} intro={c.notFound.text} />
      <p className="in" style={{ paddingBottom: 120 }}><Link className="btn" to="/">{c.notFound.back}</Link></p>
    </>
  );
}
