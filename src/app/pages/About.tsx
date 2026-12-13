import { SEO } from "../components/SEO";
import { PageHeader, Reveal, SectionTitle } from "../components/Kit";
import { useLang } from "../i18n";

export default function About() {
  const { c } = useLang();
  const a = c.aboutPage;

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <SEO title={a.title} description={a.bio[0]} />
      <div className="mx-auto max-w-6xl px-5">
        <PageHeader title={a.title} intro={a.bio[0]} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="space-y-5 text-lg leading-relaxed text-zinc-300">
              {a.bio.slice(1).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="divide-y divide-white/5 rounded-2xl border border-white/10 bg-[#111118]">
              {a.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4 px-6 py-4">
                  <dt className="text-sm text-zinc-500">{f.label}</dt>
                  <dd className="text-end font-medium text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionTitle title={a.journeyTitle} />
            <ol className="relative space-y-8 border-s border-white/10 ps-8">
              {a.journey.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.05}>
                  <li className="relative">
                    <span
                      className={`absolute -start-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                        step.current ? "border-violet-400 bg-violet-500" : "border-zinc-600 bg-[#0a0a0f]"
                      }`}
                    />
                    <p className="text-sm font-medium text-violet-300">
                      {step.period}
                      {step.current && step.period.match(/\d/) && (
                        <span className="ms-2 rounded-full bg-violet-500/15 px-2 py-0.5 text-xs">{c.common.inProgress}</span>
                      )}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">{step.title}</h3>
                    <p className="text-sm text-zinc-500">{step.place}</p>
                    <p className="mt-2 text-zinc-400">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <SectionTitle title={a.languagesTitle} />
            <ul className="space-y-3">
              {a.languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#111118] px-5 py-4">
                  <span className="font-medium text-white">{l.name}</span>
                  <span className="text-sm text-zinc-400">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
