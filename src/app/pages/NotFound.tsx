import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { useLang } from "../i18n";

export default function NotFound() {
  const { c } = useLang();
  return (
    <div className="grid min-h-[70vh] place-items-center px-5 pt-28 pb-24 text-center">
      <SEO title={c.notFound.title} />
      <div>
        <p className="font-display text-8xl font-bold text-violet-400/60">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">{c.notFound.title}</h1>
        <p className="mt-3 text-zinc-400">{c.notFound.text}</p>
        <Link to="/" className="mt-8 inline-block rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white hover:bg-violet-400">
          {c.notFound.back}
        </Link>
      </div>
    </div>
  );
}
