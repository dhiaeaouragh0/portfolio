import { SEO } from "../components/SEO";
import { PageHeader } from "../components/Kit";
import { useLang } from "../i18n";

export default function About() {
  const { c } = useLang();
  const a = c.aboutPage;
  return (
    <>
      <SEO title={a.title} description={a.bio[0]} />
      <PageHeader title={a.title} intro={a.bio[0]} />
      <div className="in two" style={{ paddingBottom: 80 }}>
        <div>{a.bio.slice(1).map((p) => <p className="lead" key={p}>{p}</p>)}</div>
        <dl className="dir">
          {a.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </div>
      <section className="in">
        <h2>{a.journeyTitle}</h2>
        <ol className="tab" style={{ marginTop: 36 }}>
          {a.journey.map((s) => (
            <li key={s.title}>
              <p>{s.period}{s.current && /\d/.test(s.period) && `, ${c.common.inProgress}`}</p>
              <div><h3>{s.title}</h3><p>{s.place}</p><p>{s.text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="in sec">
        <h2>{a.languagesTitle}</h2>
        <ul className="tab" style={{ marginTop: 36 }}>
          {a.languages.map((l) => <li key={l.name}><h3>{l.name}</h3><p>{l.level}</p></li>)}
        </ul>
      </section>
    </>
  );
}
