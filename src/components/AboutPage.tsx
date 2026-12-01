"use client";

import { FormEvent, useState } from "react";
import { useI18n } from "@/lib/i18n";

export function AboutPage() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    sessionStorage.setItem(
      "hikari-note",
      JSON.stringify({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
      }),
    );
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-sm text-moss">{t.storyKicker}</p>
      <h1 className="mt-2 max-w-3xl font-display text-4xl sm:text-6xl">{t.storyTitle}</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/75">{t.storyLead}</p>
      <p className="mt-4 max-w-2xl text-ink/75">{t.storyBody}</p>

      <h2 className="mt-12 font-display text-3xl">{t.valuesTitle}</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {t.values.map((value) => (
          <article key={value.title} className="rounded-[28px] border border-line bg-paper p-5">
            <h3 className="font-display text-2xl">{value.title}</h3>
            <p className="mt-2 text-ink/70">{value.body}</p>
          </article>
        ))}
      </div>

      <section id="contact" className="mt-14 grid gap-8 rounded-[32px] bg-forest p-6 text-ivory sm:p-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl">{t.contactTitle}</h2>
          <p className="mt-3 text-ivory/75">{t.contactBody}</p>
          <p className="mt-6 text-gold">hello@hikari.shop</p>
          <p className="text-ivory/75">Phnom Penh, Cambodia</p>
        </div>
        {sent ? (
          <p className="self-center text-lg">{t.sent}</p>
        ) : (
          <form onSubmit={submit} className="grid gap-3">
            <Field label={t.name} name="name" />
            <Field label={t.email} name="email" type="email" />
            <label className="grid gap-1 text-sm">
              {t.message}
              <textarea
                name="message"
                required
                rows={4}
                className="rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-ivory"
              />
            </label>
            <button type="submit" className="rounded-full bg-gold px-5 py-3 font-medium text-forest">
              {t.send}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="grid gap-1 text-sm">
      {label}
      <input
        name={name}
        type={type}
        required
        className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-ivory"
      />
    </label>
  );
}
