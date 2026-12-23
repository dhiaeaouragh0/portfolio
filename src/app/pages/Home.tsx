import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { SEO } from "../components/SEO";
import { useLang } from "../i18n";
import { CONTACT } from "../content";
import { gsap, ScrollTrigger, SplitText, MOTION, assemble } from "../motion";

type Row = { id: string; image: string; status: "live" | "offline" | "done"; url?: string; detail: string };

const ROWS: Row[] = [
  { id: "saas", image: "/images/saas-shops.webp", status: "live", detail: "saas" },
  { id: "riha", image: "/images/shop-riha.webp", status: "live", url: "https://riha.dhiae.space", detail: "riha" },
  { id: "miska", image: "/images/shop-miska.webp", status: "live", url: "https://miska.website", detail: "saas" },
  { id: "miel", image: "/images/shop-miel.webp", status: "live", url: "https://miel.dhiae.space/fr", detail: "saas" },
  { id: "outerspace", image: "/images/shop-skins.webp", status: "live", url: "https://skins.dhiae.space", detail: "outerspace" },
  { id: "outer5", image: "/images/outer5.webp", status: "offline", detail: "outer5" },
  { id: "homeserver", image: "/images/server-3d.webp", status: "live", detail: "homeserver" },
  { id: "cowcar", image: "/images/cowcar.webp", status: "done", detail: "cowcar" },
];

function useWide() {
  const query = "(min-width:861px)";
  const [wide, setWide] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const m = matchMedia(query);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

function View({ row, before }: { row: Row; before?: Row }) {
  const { c } = useLang();
  const [, name, text] = c.home.rows[row.id];
  return (
    <div className="view">
      <div className="pic">
        {before && before.id !== row.id && <img src={before.image} alt="" />}
        <img key={row.id} src={row.image} alt={name} width={1200} height={750} />
      </div>
      <div className="tag" key={row.id}>
        <b>{name}</b>
        {text}
        <div>
          {row.url && <a className="lk" href={row.url} target="_blank" rel="noopener noreferrer">{c.common.viewSite}</a>}
          <Link className="lk" to={`/projects#${row.detail}`}>{c.home.details}</Link>
        </div>
      </div>
    </div>
  );
}

// The project list reads like a computer shop's quote. Wide screens show the
// picked line's picture beside the list, phones open it under the line.
function Lines() {
  const { c } = useLang();
  const wide = useWide();
  const [[now, before], pick] = useState<[number, number | undefined]>([1, undefined]);
  const choose = (i: number) => pick(([cur]) => (cur === i ? [cur, undefined] : [i, cur]));

  // Pictures of the other lines are fetched once the page is idle, so a hover never waits.
  useEffect(() => {
    if (!wide) return;
    const t = setTimeout(() => ROWS.forEach((r) => (new Image().src = r.image)), 1500);
    return () => clearTimeout(t);
  }, [wide]);

  return (
    <div className="cols">
      <ol className="rows">
        {ROWS.map((r, i) => {
          const [part, name] = c.home.rows[r.id];
          return (
            <li className="row" key={r.id}>
              <button
                type="button"
                aria-expanded={now === i}
                onClick={() => (wide || now !== i ? choose(i) : pick([-1, undefined]))}
                onPointerEnter={(e) => wide && e.pointerType === "mouse" && choose(i)}
                onFocus={(e) => wide && e.target.matches(":focus-visible") && choose(i)}
              >
                <span>{part}</span>
                <strong>{name}</strong>
                <em>{c.home.status[r.status]}</em>
              </button>
              {!wide && now === i && <View row={r} />}
            </li>
          );
        })}
      </ol>
      {wide && <View row={ROWS[Math.max(now, 0)]} before={before === undefined ? undefined : ROWS[before]} />}
    </div>
  );
}

type Store3D = { st: Record<string, number>; touch: () => void; focus: (i: number) => void; destroy: () => void };
// Where each part is alone on top, as a share of the section's scroll.
const STOPS = [0.13, 0.36, 0.56, 0.76];

// An online store taken apart like a PC. The scroll removes one part after the
// other and builds it back; the 3D can be turned and its parts picked.
// Without motion or WebGL, still pictures of the same parts are shown instead.
function Exploded() {
  const { c } = useLang();
  const t = c.home;
  const box = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [whole, setWhole] = useState(false);
  const [ready, setReady] = useState(false);
  const [live] = useState(() => matchMedia(MOTION).matches);

  const goTo = (i: number) => {
    const el = box.current;
    if (!el || !live) return;
    const from = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: from + (el.offsetHeight - innerHeight) * STOPS[i], behavior: "smooth" });
  };

  useEffect(() => {
    const el = box.current;
    if (!el || !live) return;
    const stack = el.querySelector<HTMLElement>(".stack")!;
    const still = { open: 0, out3: 0, out2: 0, out1: 0, y: 1.4, zoom: 1, turn: -0.22 };
    let store: Store3D | undefined, gone = false, step = 0;
    const show = () => {
      if (store) { Object.assign(store.st, still); store.touch(); }
      else stack.style.setProperty("--p", String(still.open));
    };
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onUpdate: show,
      scrollTrigger: {
        trigger: el, start: "top top", end: "bottom bottom", scrub: 0.7,
        onUpdate: ({ progress: p }) => {
          const n = p < 0.25 ? 0 : p < 0.46 ? 1 : p < 0.67 ? 2 : 3;
          setWhole(p > 0.88);
          setOn(n);
          if (n !== step) { step = n; store?.focus(n); }
        },
      },
    });
    tl.to(still, { open: 1, y: 5, zoom: 0.98, duration: 1.1 }, 0)
      .to(still, { turn: 0.3, duration: 10, ease: "none" }, 0)
      .to(still, { out3: 1, y: 3.9, zoom: 1, duration: 1.1, ease: "power2.in" }, 1.9)
      .to(still, { out2: 1, y: 2.3, zoom: 1.02, duration: 1.1, ease: "power2.in" }, 4)
      .to(still, { out1: 1, y: 0.6, zoom: 1.03, duration: 1.1, ease: "power2.in" }, 6.1)
      .to(still, { open: 0, y: 1.4, zoom: 1, duration: 0.5 }, 8.1)
      .to(still, { out1: 0, duration: 0.7, ease: "power3.out" }, 8.1)
      .to(still, { out2: 0, duration: 0.7, ease: "power3.out" }, 8.4)
      .to(still, { out3: 0, duration: 0.7, ease: "power3.out" }, 8.7)
      .to({}, { duration: 0.6 }, 9.4);

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("../three-store.js")
        .then((m) => m.mount(stack, { onPick: goTo }))
        .then((s: Store3D) => {
          if (gone) return s.destroy();
          store = s; show(); s.focus(step); setReady(true);
        })
        .catch(() => {}); // no WebGL: the still pictures stay
    }, { rootMargin: "45% 0px" });
    // not before the headline has finished moving
    const wait = setTimeout(() => io.observe(el), 1700);
    return () => { gone = true; clearTimeout(wait); io.disconnect(); tl.scrollTrigger?.kill(); tl.kill(); store?.destroy(); setReady(false); };
  }, [live]);

  return (
    <div className={live ? "live" : undefined}>
      <section className="boom" ref={box}>
        <div className="in">
          <div className="say">
            <h2>{t.openTitle}</h2>
            <p className="lead">{t.openText}</p>
            <ol className={whole ? "whole" : undefined}>
              {t.layers.map((l, i) => (
                <li key={l.name} className={i === on ? "on" : undefined} onClick={() => goTo(i)}>
                  <h3>{live ? <button type="button">{l.name}</button> : l.name}</h3>
                  <p>{l.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={ready ? "stack ready" : "stack"}>
            {["server", "board", "dash", "shop"].map((name, i) => (
              <img key={name} src={`/images/layer-${name}.webp`} alt="" width={1200} height={860} loading="lazy" style={{ "--k": 1.5 - i } as React.CSSProperties} />
            ))}
            {ready && <p className="hint">{t.turn}</p>}
          </div>
        </div>
      </section>
    </div>
  );
}

function Quote() {
  const { c } = useLang();
  const t = c.home;
  const [picked, setPicked] = useState<number[]>([0]);
  const names = picked.map((i) => t.parts[i].name);
  const text = `${t.waHello}\n${names.map((n) => `- ${n}`).join("\n")}\n`;
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  return (
    <section className="sec" id="devis">
      <div className="in">
        <h2>{t.quoteTitle}</h2>
        <p className="lead" style={{ marginTop: 18 }}>{t.quoteText}</p>
        <div className="cols quote">
          <div>
            {t.parts.map((p, i) => (
              <label className="part" key={p.name}>
                <input type="checkbox" checked={picked.includes(i)} onChange={() => toggle(i)} />
                <h3>{p.name}</h3>
                <span>{p.text}</span>
              </label>
            ))}
          </div>
          <div className="ticket">
            <h3>{t.ticket}</h3>
            <ul aria-live="polite">{names.length ? names.map((n) => <li key={n}>{n}</li>) : <li>{t.empty}</li>}</ul>
            <dl><dt>{t.price}</dt><dd>{t.priceValue}</dd></dl>
            <a className="btn" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(names.length ? text : t.waHello + " ")}`} target="_blank" rel="noopener noreferrer">{t.sendWa}</a>
            <Link className="lk" to="/contact" state={names.length ? { subject: names.join(", ") } : undefined}>{t.sendMail}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { c, lang } = useLang();
  const t = c.home;
  const page = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(page);
    mm.add(MOTION, () => {
      // The headline is put together letter by letter, then the list slides in.
      const split = SplitText.create(".open h1 span", { type: "words,chars", aria: "none" });
      gsap.timeline({ onComplete: () => split.revert() })
        .from(split.chars, assemble(0.022))
        .from(".row", { xPercent: -14, opacity: 0, duration: 0.55, stagger: 0.06, ease: "back.out(1.5)", clearProps: "all" }, 0.45)
        .from(".cols > .view", { x: 160, rotation: 5, duration: 0.8, ease: "back.out(1.3)", clearProps: "all" }, 0.6);
      gsap.from(".part", { xPercent: -10, opacity: 0, duration: 0.55, stagger: 0.09, ease: "back.out(1.5)", clearProps: "all", scrollTrigger: { trigger: ".quote", start: "top 78%", once: true } });
      gsap.from(".ticket", { x: 220, y: -90, rotation: 16, opacity: 0, duration: 0.95, ease: "back.out(1.4)", clearProps: "all", scrollTrigger: { trigger: ".ticket", start: "top 85%", once: true } });
      const big = SplitText.create(".boom h2, #devis h2, .story h2", { type: "words", aria: "none" });
      [".boom", "#devis", ".story"].forEach((s) => gsap.from(big.words.filter((w) => w.closest(s)), { yPercent: 70, rotation: 6, opacity: 0, duration: 0.6, stagger: 0.05, ease: "back.out(1.7)", scrollTrigger: { trigger: `${s} h2`, start: "top 88%", once: true } }));
      return () => { split.revert(); big.revert(); };
    });
    return () => mm.revert();
  }, [lang]);

  useEffect(() => { ScrollTrigger.refresh(); }, [lang]);

  return (
    <div ref={page}>
      <SEO />
      <section className="in open">
        <h1>{t.title.map((line) => <span key={line}>{line} </span>)}</h1>
        <p className="lead">{t.intro}</p>
        <Lines />
      </section>
      <Exploded />
      <Quote />
      <section className="sec story">
        <div className="in two">
          <h2>{t.storyTitle}</h2>
          <div>
            <p className="lead">{c.aboutPage.bio[2]}</p>
            <p className="lead">{c.aboutPage.bio[1]}</p>
            <p className="acts">
              <Link className="lk" to="/about">{t.storyMore}</Link>
              <Link className="lk" to="/skills">{t.skillsMore}</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
