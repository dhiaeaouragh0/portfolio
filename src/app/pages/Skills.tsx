import { SEO } from "../components/SEO";
import { PageHeader } from "../components/Kit";
import { useLang } from "../i18n";

export default function Skills() {
  const { c } = useLang();
  const s = c.skillsPage;
  return (
    <>
      <SEO title={s.title} description={s.intro} />
      <PageHeader title={s.title} intro={s.intro} />
      <div className="in">
        <ul className="tab">
          {s.groups.map((g) => (
            <li key={g.id}>
              <h2 style={{ fontSize: "clamp(27px,2.9vw,44px)" }}>{g.title}</h2>
              <div>
                <p>{g.items.join(", ")}</p>
                <p>{s.usedIn} {g.usedIn}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <section className="in sec">
        <h2>{s.processTitle}</h2>
        <ol className="tab" style={{ marginTop: 40 }}>
          {s.process.map((step) => (
            <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>
          ))}
        </ol>
      </section>
    </>
  );
}
