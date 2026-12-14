import { Activity, Code2, Cpu, Database, Network, Plug, Server, Smartphone, Wrench } from "lucide-react";
import { SEO } from "../components/SEO";
import { Chip, PageHeader, Reveal, SectionTitle } from "../components/Kit";
import { useLang } from "../i18n";

const ICONS: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  data: Database,
  integrations: Plug,
  devops: Wrench,
  security: Activity,
  network: Network,
  mobile: Smartphone,
  hardware: Cpu,
};

export default function Skills() {
  const { c } = useLang();
  const s = c.skillsPage;

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <SEO title={s.title} description={s.intro} />
      <div className="mx-auto max-w-6xl px-5">
        <PageHeader title={s.title} intro={s.intro} />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {s.groups.map((g, i) => {
            const Icon = ICONS[g.id];
            return (
              <Reveal key={g.id} delay={(i % 3) * 0.08}>
                <section className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#111118] p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                      <Icon size={20} />
                    </span>
                    <h2 className="font-display text-xl font-semibold text-white">{g.title}</h2>
                  </div>
                  <div className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                    {g.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                  <p className="mt-5 border-t border-white/5 pt-4 text-sm text-zinc-500">
                    <span className="font-medium text-zinc-400">{s.usedIn} </span>
                    {g.usedIn}
                  </p>
                </section>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24">
          <SectionTitle title={s.processTitle} />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.process.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08}>
                <li className="h-full rounded-2xl border border-white/10 bg-[#111118] p-6">
                  <span className="font-display text-3xl font-bold text-violet-400/70">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
