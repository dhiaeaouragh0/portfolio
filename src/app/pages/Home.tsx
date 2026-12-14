import { motion } from "motion/react";
import { Link } from "react-router";
import { Activity, ArrowRight, ArrowUpRight, Bot, Code2, Network, Server, ShoppingBag, Wrench } from "lucide-react";
import { SEO } from "../components/SEO";
import { BrowserFrame, Chip, Reveal, SectionTitle } from "../components/Kit";
import { useLang } from "../i18n";
import { CONTACT, PROJECTS, SHOPS } from "../content";

const SERVICE_ICONS = [ShoppingBag, Code2, Server, Bot];
// Skill groups previewed on the home page (full list on /skills).
const STACK_GROUPS = [
  { id: "frontend", icon: Code2 },
  { id: "backend", icon: Server },
  { id: "devops", icon: Wrench },
  { id: "security", icon: Activity },
  { id: "network", icon: Network },
];
// Hero screenshots: the big one first, then the two small ones.
const HERO = ["bella", "riha", "miska"].map((id) => SHOPS.find((s) => s.id === id)!);
const FEATURED = ["saas", "outerspace", "homeserver"];

export default function Home() {
  const { c } = useLang();
  const h = c.home;

  return (
    <>
      <SEO />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {h.available}
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-7xl">
              Aouragh
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                Dhiaeddine
              </span>
            </h1>
            <p className="mt-4 font-display text-xl font-medium text-zinc-300 sm:text-2xl">{h.role}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">{h.intro}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:bg-violet-400"
              >
                {h.ctaProjects}
                <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-zinc-200 transition hover:border-violet-400 hover:text-white"
              >
                {h.ctaContact}
              </Link>
            </div>
          </motion.div>

          {/* Real work, straight away */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-xl pb-10 lg:pb-16"
          >
            <a href={HERO[0].url} target="_blank" rel="noopener noreferrer" className="relative block transition hover:-translate-y-1">
              <BrowserFrame src={HERO[0].image} alt={HERO[0].name} url={HERO[0].url} eager />
              {HERO[0].demo && (
                <span className="absolute end-3 top-11 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  {c.common.demo}
                </span>
              )}
            </a>
            <a
              href={HERO[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-2 -start-4 w-1/2 transition hover:-translate-y-1 sm:-start-10"
            >
              <BrowserFrame src={HERO[1].image} alt={HERO[1].name} url={HERO[1].url} eager />
            </a>
            <a
              href={HERO[2].url}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -end-3 -bottom-8 hidden w-[42%] transition hover:-translate-y-1 sm:block"
            >
              <BrowserFrame src={HERO[2].image} alt={HERO[2].name} url={HERO[2].url} eager />
            </a>
          </motion.div>
        </div>

        {/* Proof in numbers */}
        <div className="relative mx-auto mt-16 max-w-6xl px-5">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {h.stats.map((s) => (
              <div key={s.label} className="bg-[#0d0d14] p-5 sm:p-6">
                <dt className="font-display text-3xl font-bold text-white sm:text-4xl">{s.value}</dt>
                <dd className="mt-1.5 text-sm leading-snug text-zinc-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured work */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle title={h.featuredTitle} text={h.featuredText} />
            <Link to="/projects" className="mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200">
              {c.common.allProjects} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {FEATURED.map((id, i) => {
              const meta = PROJECTS.find((p) => p.id === id)!;
              const text = c.projects[id];
              return (
                <Reveal key={id} delay={i * 0.1}>
                  <Link
                    to={`/projects#${id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111118] transition hover:-translate-y-1 hover:border-violet-400/40"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={meta.image}
                        alt={text.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">{text.type}</span>
                      <h3 className="mt-2 font-display text-xl font-semibold text-white">{text.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{text.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {meta.stack.slice(0, 4).map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-white/5 bg-[#0d0d14] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle title={h.servicesTitle} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {h.services.map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <Reveal key={s.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#111118] p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-20 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{h.stackTitle}</h3>
            <Link to="/skills" className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 hover:text-violet-200">
              {h.allSkills} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STACK_GROUPS.map(({ id, icon: Icon }, i) => {
              const g = c.skillsPage.groups.find((x) => x.id === id)!;
              return (
                <Reveal key={id} delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#111118] p-5">
                    <div className="flex items-center gap-2.5">
                      <Icon size={18} className="shrink-0 text-violet-300" />
                      <h4 className="font-display text-sm font-semibold leading-tight text-white">{g.title}</h4>
                    </div>
                    <ul className="mt-4 space-y-1.5 text-sm text-zinc-400">
                      {g.items.slice(0, 6).map((t) => (
                        <li key={t} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400/70" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-24">
        <Reveal className="mx-auto max-w-6xl px-5">
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-600/25 via-[#13101f] to-[#0d0d14] px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[100px]" />
            <h2 className="relative font-display text-3xl font-bold text-white sm:text-5xl">{h.ctaTitle}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-zinc-300">{h.ctaText}</p>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-zinc-900 transition hover:bg-violet-100"
              >
                {h.ctaButton} <ArrowRight size={18} />
              </Link>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-white/40"
              >
                WhatsApp <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
