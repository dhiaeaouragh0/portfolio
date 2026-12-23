import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLocation } from "react-router";
import emailjs from "@emailjs/browser";
import { SEO } from "../components/SEO";
import { PageHeader } from "../components/Kit";
import { useLang } from "../i18n";
import { CONTACT } from "../content";

type Status = "idle" | "loading" | "success" | "error";
const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { c } = useLang();
  const t = c.contactPage;
  // The quote on the home page passes the picked parts along as the subject.
  const subject = (useLocation().state as { subject?: string } | null)?.subject ?? "";
  const [form, setForm] = useState({ ...EMPTY, subject });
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

  const field = { onChange, required: true };
  return (
    <>
      <SEO title={t.title} description={t.intro} />
      <PageHeader title={t.title} intro={t.intro} />
      <div className="in cols" style={{ paddingBottom: 110 }}>
        <form className="form" onSubmit={onSubmit}>
          <div className="duo">
            <label>{t.name}<input {...field} name="name" autoComplete="name" value={form.name} placeholder={t.namePh} /></label>
            <label>{t.email}<input {...field} name="email" type="email" autoComplete="email" value={form.email} placeholder={t.emailPh} /></label>
          </div>
          <label>{t.subject}<input {...field} name="subject" value={form.subject} placeholder={t.subjectPh} /></label>
          <label>{t.message}<textarea {...field} name="message" rows={7} value={form.message} placeholder={t.messagePh} /></label>
          <button className="btn red" type="submit" disabled={status === "loading"}>{status === "loading" ? t.sending : t.send}</button>
          <div role="status">
            {status === "success" && <p className="msg">{t.success}</p>}
            {status === "error" && (
              <>
                <p className="msg bad">{t.error}</p>
                <a className="btn" style={{ marginTop: 12 }} target="_blank" rel="noopener noreferrer" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`${form.subject}\n\n${form.message}\n\n${form.name}, ${form.email}`)}`}>{t.errorWa}</a>
              </>
            )}
          </div>
        </form>
        <div>
          <h2 style={{ fontSize: "clamp(28px,3vw,46px)", marginBottom: 22 }}>{t.direct}</h2>
          <dl className="dir">
            <dt>{t.whatsapp}, {t.phone.toLowerCase()}</dt><dd><a href={CONTACT.whatsapp}>{CONTACT.phone}</a></dd>
            <dt>{t.email}</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd>
            <dt>GitHub</dt><dd><a href={CONTACT.github}>{CONTACT.githubLabel}</a></dd>
            <dt>{t.location}</dt><dd>{t.locationValue}</dd>
            <dt>{t.availabilityTitle}</dt><dd>{t.availability.join(", ")}</dd>
          </dl>
        </div>
      </div>
    </>
  );
}
