import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { SEO } from "../components/SEO";
import { BrowserFrame, Chip, PageHeader, ProjectLinks, Reveal } from "../components/Kit";
import { useLang } from "../i18n";
import { PROJECTS, SHOPS, type Category } from "../content";

type Filter = "all" | Category;
const FILTERS: Filter[] = ["all", "ecommerce", "gaming", "infra", "mobile"];

export default function Projects() {
  const { c } = useLang();
  const p = c.projectsPage;
  const [filter, setFilter] = useState<Filter>("all");

  const saas = PROJECTS.find((x) => x.id === "saas")!;
  const saasText = c.projects.saas;
  const showSaas = filter === "all" || filter === saas.category;
  const others = PROJECTS.filter((x) => !x.featured && (filter === "all" || x.category === filter));
  const count = (f: Filter) => PROJECTS.filter((x) => f === "all" || x.category === f).length;

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <SEO title={p.title} description={p.intro} />
      <div className="mx-auto max-w-6xl px-5">
        <PageHeader title={p.title} intro={p.intro} />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                filter === f
                  ? "border-violet-400 bg-violet-500/15 text-white"
                  : "border-white/10 text-zinc-400 hover:border-white/25 hover:text-white"
              }`}
            >
              {p.filters[f]} <span className="ms-1 text-xs text-zinc-500">{count(f)}</span>
            </button>
          ))}
        </div>

        {/* Main product: the SaaS, as a case study */}
        {showSaas && (
          <Reveal className="mt-14">
            <article id="saas" className="scroll-mt-28 overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-600/15 via-[#111118] to-[#111118]">
              <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">{saasText.type}</span>
                  <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{saasText.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-zinc-300">{saasText.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {saasText.highlights.map((hl) => (
                      <li key={hl} className="flex gap-3 text-sm leading-relaxed text-zinc-400">
                        <Check size={18} className="mt-0.5 shrink-0 text-violet-400" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {saas.stack.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">{p.shopsTitle}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {SHOPS.map((shop) => (
                      <a key={shop.id} href={shop.url} target="_blank" rel="noopener noreferrer" className="group block">
                        <BrowserFrame src={shop.image} alt={shop.name} className="transition group-hover:-translate-y-1 group-hover:border-violet-400/40" />
                        <span className="mt-2 flex flex-wrap items-center gap-x-1 text-sm font-medium text-zinc-300 group-hover:text-white">
                          <span className="whitespace-nowrap">{shop.name}</span>
                          {shop.demo && <span className="text-xs font-normal text-zinc-500">({c.common.demo})</span>}
                          <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-violet-300" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Everything else */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {others.map((project) => {
              const text = c.projects[project.id];
              return (
                <motion.article
                  layout
                  key={project.id}
                  id={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111118] transition-colors hover:border-violet-400/30"
                >
                  <div className="overflow-hidden border-b border-white/5 bg-[#16161f]">
                    <img src={project.image} alt={text.title} loading="lazy" className="aspect-[16/9] w-full object-cover object-top" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">{text.type}</span>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-white">{text.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{text.summary}</p>
                    {text.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2">
                        {text.highlights.map((hl) => (
                          <li key={hl} className="flex gap-2.5 text-sm leading-relaxed text-zinc-400">
                            <Check size={16} className="mt-0.5 shrink-0 text-violet-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                      <ProjectLinks website={project.website} github={project.github} labels={c.common} />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
