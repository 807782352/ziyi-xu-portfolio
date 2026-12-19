import { useState } from "react";
import { useLanguage } from "../i18n/context";
import { EMAIL, SOCIAL } from "../content/content";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Icon from "../ui/Icon";

// Web3Forms access keys are designed to be public (they only allow sending to the owner's inbox)
const EMAIL_TOKEN = "5ecfee2f-cae1-4260-bdbc-07d8e236d56f";

const INIT_FORM = { firstName: "", lastName: "", email: "", phone: "", message: "" };

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const f = c.form;

  const [form, setForm] = useState(INIT_FORM);
  // idle | submitting | sent | error
  const [state, setState] = useState("idle");

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (state === "sent" || state === "error") setState("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (state === "submitting") return;
    setState("submitting");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...form,
          access_key: EMAIL_TOKEN,
          subject: `Portfolio message from ${form.firstName} ${form.lastName}`,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      setState("sent");
      setForm(INIT_FORM); // only clear after a successful send
    } catch {
      setState("error");
    }
  };

  const buttonLabel = { idle: f.send, submitting: f.sending, sent: f.sent, error: f.retry }[state];

  return (
    <section id="contact" className="container-page">
      <div className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div>
          <SectionHeading label={c.label} title={c.title} subtitle={c.subtitle} />
          <Reveal className="space-y-4 text-sm">
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 text-zinc-200 transition-colors hover:text-orange-300"
            >
              <Icon name="mail" className="h-5 w-5 text-zinc-500" />
              <span className="break-all">{EMAIL}</span>
            </a>
            <p className="flex items-center gap-3 text-zinc-400">
              <Icon name="pin" className="h-5 w-5 text-zinc-500" />
              {c.location}
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-2.5 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Icon name="linkedin" className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-2.5 text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Icon name="github" className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <form onSubmit={handleSubmit} className="card space-y-4 p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input" name="firstName" autoComplete="given-name" placeholder={f.firstName} aria-label={f.firstName} value={form.firstName} onChange={update("firstName")} required />
              <input className="input" name="lastName" autoComplete="family-name" placeholder={f.lastName} aria-label={f.lastName} value={form.lastName} onChange={update("lastName")} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input" type="email" name="email" autoComplete="email" placeholder={f.email} aria-label={f.email} value={form.email} onChange={update("email")} required />
              <input className="input" type="tel" name="phone" autoComplete="tel" placeholder={f.phone} aria-label={f.phone} value={form.phone} onChange={update("phone")} />
            </div>
            <textarea className="input h-40 resize-y" name="message" placeholder={f.message} aria-label={f.message} value={form.message} onChange={update("message")} required />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button htmlType="submit" disabled={state === "submitting"} className="w-full sm:w-auto">
                {buttonLabel}
                <Icon name={state === "sent" ? "check" : "arrowRight"} />
              </Button>
              {(state === "sent" || state === "error") && (
                <p role="status" className={`text-sm ${state === "sent" ? "text-emerald-400" : "text-red-400"}`}>
                  {state === "sent" ? f.success : f.error}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
