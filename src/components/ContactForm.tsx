"use client";

import { useRef, useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import styles from "./ContactForm.module.css";

const reasons = ["A job", "A project or collaboration", "Something else"];
type Errors = { name?: string; message?: string };

/**
 * The site has no mail server, so the form writes the email and hands it to
 * the visitor's own email app. The copy button covers people without one.
 */
export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState<"yes" | "failed" | null>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found: Errors = {};
    if (!get("name")) found.name = "Enter your name.";
    if (!get("message")) found.message = "Write a short message.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const body = `${get("message")}\n\n${get("name")}`;
    const subject = `${get("reason")}: message from ${get("name")}`;
    setDraft(body);
    setCopied(null);
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\n\n${draft}`);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <form ref={form} className={styles.form} onSubmit={submit} noValidate>
      <div>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name && "name-error"} />
        {errors.name && <p id="name-error" className={styles.error}>{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="reason">What is it about?</label>
        <select id="reason" name="reason">{reasons.map((r) => <option key={r}>{r}</option>)}</select>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={4} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message && "message-error"} />
        {errors.message && <p id="message-error" className={styles.error}>{errors.message}</p>}
      </div>
      <button type="submit" className="button solid">Write the email</button>
      <div role="status" className={styles.status}>
        {draft === null ? (
          <p>This opens your email app with the message filled in. Nothing is sent until you press send there.</p>
        ) : (
          <>
            <p>
              {copied === "yes"
                ? `Copied. Paste it into an email to ${profile.email}.`
                : copied === "failed"
                  ? `Copying is blocked in this browser. Please write to ${profile.email}.`
                  : "Your email app should be open. If it is not, copy the message and send it yourself."}
            </p>
            {copied === null && <button type="button" onClick={copy}>Copy the message</button>}
          </>
        )}
      </div>
    </form>
  );
}
