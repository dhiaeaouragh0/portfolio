import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
export { gsap, ScrollTrigger, SplitText };

export const MOTION = "(prefers-reduced-motion: no-preference)";

// Letters arrive like loose parts and snap into place.
export const assemble = (each: number): gsap.TweenVars => ({
  x: () => gsap.utils.random(-130, 130),
  y: () => gsap.utils.random(-150, 110),
  rotation: () => gsap.utils.random(-95, 95),
  opacity: 0,
  duration: 0.85,
  stagger: { each, from: "random" },
  ease: "back.out(1.5)",
});
