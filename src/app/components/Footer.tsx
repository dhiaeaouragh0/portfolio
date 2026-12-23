import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";
import { useLang } from "../i18n";
import { CONTACT } from "../content";
import { gsap, SplitText, MOTION, assemble } from "../motion";

export function Footer() {
  const { c, lang } = useLang();
  const { pathname } = useLocation();
  const box = useRef<HTMLElement>(null);

  // The last headline is built by the scroll, on every page.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(box);
    mm.add(MOTION, () => {
      const split = SplitText.create(".big", { type: "words,chars", aria: "none" });
      gsap.from(split.chars, { ...assemble(0.05), ease: "power2.out", scrollTrigger: { trigger: box.current, start: "top 92%", end: "bottom bottom", scrub: 0.6 } });
      return () => split.revert();
    });
    return () => mm.revert();
  }, [lang, pathname]);

  return (
    <footer className="end" ref={box}>
      <div className="in">
        <p className="big">{c.home.endTitle}</p>
        <div className="acts">
          <a className="btn" href={CONTACT.whatsapp}>WhatsApp</a>
          <a className="btn line" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <small>
          <span>Dhiaeddine Aouragh, {c.contactPage.locationValue}</span>
          <a href={CONTACT.github}>GitHub</a>
        </small>
      </div>
    </footer>
  );
}
