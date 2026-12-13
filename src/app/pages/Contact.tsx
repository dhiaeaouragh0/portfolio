import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Github, Mail, MapPin, MessageCircle, Phone, Send, XCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { SEO } from "../components/SEO";
import { PageHeader, Reveal } from "../components/Kit";
import { useLang } from "../i18n";
import { CONTACT } from "../content";

type Status = "idle" | "loading" | "success" | "error";
const EMPTY = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#0a0a0f] px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20";

export default function Contact() {
  const { c } = useLang();
  const t = c.contactPage;
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status === "success" || status === "error") setStatus("idle");
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { ...form },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setForm(EMPTY);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const direct = [
    { icon: MessageCircle, label: t.whatsapp, value: CONTACT.phone, href: CONTACT.whatsapp },
    { icon: Mail, label: c.contactPage.email, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: t.phone, value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: Github, label: "GitHub", value: CONTACT.githubLabel, href: CONTACT.github },
  ];

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <SEO title={t.title} description={t.intro} />
      <div className="mx-auto max-w-6xl px-5">
        <PageHeader title={t.title} intro={t.intro} />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 bg-[#111118] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-white">{t.formTitle}</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">{t.name}</span>
                  <input name="name" required autoComplete="name" value={form.name} onChange={onChange} placeholder={t.namePh} className={inputClass} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-300">{t.email}</span>
                  <input name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder={t.emailPh} className={inputClass} />
                </label>
              </div>
              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">{t.subject}</span>
                <input name="subject" required value={form.subject} onChange={onChange} placeholder={t.subjectPh} className={inputClass} />
              </label>
              <label className="mt-5 block">
                <span className="mb-2 block text-sm font-medium text-zinc-300">{t.message}</span>
                <textarea name="message" required rows={6} value={form.message} onChange={onChange} placeholder={t.messagePh} className={`${inputClass} resize-y`} />
              </label>

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400 disabled:opacity-60"
              >
                <Send size={18} />
                {status === "loading" ? t.sending : t.send}
              </button>

              <AnimatePresence>
                {(status === "success" || status === "error") && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                      status === "success" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
                    }`}
                  >
                    {status === "success" ? <CheckCircle2 size={18} className="shrink-0" /> : <XCircle size={18} className="shrink-0" />}
                    {status === "success" ? t.success : t.error}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-[#111118] p-6">
                <h2 className="font-display text-lg font-semibold text-white">{t.direct}</h2>
                <ul className="mt-4 space-y-1">
                  {direct.map((d) => (
                    <li key={d.label}>
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-xl px-2 py-2.5 transition hover:bg-white/5"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                          <d.icon size={18} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs text-zinc-500">{d.label}</span>
                          <span className="block truncate text-white" dir="ltr">{d.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-4 px-2 py-2.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                      <MapPin size={18} />
                    </span>
                    <span>
                      <span className="block text-xs text-zinc-500">{t.location}</span>
                      <span className="block text-white">{t.locationValue}</span>
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {t.availabilityTitle}
                </h2>
                <ul className="mt-4 space-y-2 text-zinc-300">
                  {t.availability.map((a) => (
                    <li key={a} className="flex items-center gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-400" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
