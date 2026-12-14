import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ArrowUpRight, Github, Lock } from "lucide-react";

// Fades content in once when it scrolls into view.
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl"
      >
        {title}
        <span className="text-violet-400">.</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-5 text-lg leading-relaxed text-zinc-400"
      >
        {intro}
      </motion.p>
    </header>
  );
}

export function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 max-w-2xl text-zinc-400">{text}</p>}
    </div>
  );
}

// A screenshot inside a minimal browser window.
export function BrowserFrame({ src, alt, url, className = "", eager = false }: { src: string; alt: string; url?: string; className?: string; eager?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#16161f] shadow-2xl shadow-black/50 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        {url && <span className="ms-3 truncate text-[11px] text-zinc-500">{url.replace(/^https?:\/\//, "")}</span>}
      </div>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} className="aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300">{children}</span>
  );
}

export function ProjectLinks({
  website,
  github,
  labels,
}: {
  website?: string;
  github?: string;
  labels: { viewSite: string; code: string; privateCode: string; offline: string };
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          {labels.viewSite} <ArrowUpRight size={16} />
        </a>
      )}
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-violet-400 hover:text-white"
        >
          <Github size={16} /> {labels.code}
        </a>
      )}
      {!website && !github && (
        <span className="inline-flex items-center gap-1.5 text-sm text-zinc-500">
          <Lock size={14} /> {labels.privateCode}
        </span>
      )}
    </div>
  );
}
