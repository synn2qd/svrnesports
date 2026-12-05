"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { contact, shopify } from "@/config/site";
import { inquiryTypes } from "@/content/brand";

type Fields = { name: string; email: string; type: string; message: string; company: string };
type Errors = Partial<Record<keyof Fields, string>>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailOk(f.email)) e.email = "Please enter a valid email address.";
  if (!inquiryTypes.some((t) => t.value === f.type)) e.type = "Choose what your message is about.";
  if (f.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  return e;
}

export default function ContactForm() {
  const params = useSearchParams();
  const initialType = inquiryTypes.some((t) => t.value === params.get("type")) ? (params.get("type") as string) : "general";
  const [fields, setFields] = useState<Fields>({ name: "", email: "", type: initialType, message: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const configured = Boolean(contact.formEndpoint);

  useEffect(() => setFields((f) => ({ ...f, type: initialType })), [initialType]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (!configured || !contact.formEndpoint) {
      setState({ kind: "error", message: "Online messages aren't switched on yet." });
      return;
    }
    if (fields.company) return setState({ kind: "sent" }); // honeypot: silently drop bots
    setState({ kind: "sending" });
    try {
      const res = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: fields.name, email: fields.email, inquiry: fields.type, message: fields.message }),
      });
      if (!res.ok) throw new Error(`The form service responded with ${res.status}.`);
      setState({ kind: "sent" });
      setFields({ name: "", email: "", type: "general", message: "", company: "" });
    } catch (err) {
      setState({ kind: "error", message: err instanceof Error ? err.message : "The message could not be sent." });
    }
  }

  const input = "mt-2 w-full border border-dark-grey bg-transparent px-4 py-3.5 text-base text-white placeholder:text-dark-grey focus:border-white focus:outline-none";
  const label = "eyebrow text-silver";

  if (state.kind === "sent")
    return (
      <div role="status" className="border border-white p-8">
        <p className="display text-4xl">Message sent.</p>
        <p className="mt-3 text-silver">Thank you — we&rsquo;ll reply to the email address you gave us.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6" aria-describedby={configured ? undefined : "form-status"}>
      {!configured && (
        <p id="form-status" className="border border-dark-grey bg-graphite p-4 text-sm text-silver">
          Online messages aren&rsquo;t switched on yet{contact.email ? "" : ", and our public contact address will be published soon"}.
          {contact.email && (
            <>
              {" "}Until then, email{" "}
              <a className="u-link text-white" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </>
          )}
        </p>
      )}
      <div>
        <label htmlFor="f-type" className={label}>
          Inquiry
        </label>
        <select id="f-type" value={fields.type} onChange={set("type")} className={`${input} appearance-none`} aria-invalid={Boolean(errors.type)}>
          {inquiryTypes.map((t) => (
            <option key={t.value} value={t.value} className="bg-black">
              {t.label}
            </option>
          ))}
        </select>
        {errors.type && <p className="mt-2 text-sm text-white">{errors.type}</p>}
        {fields.type === "apparel" && (
          <p className="mt-3 text-sm text-silver">
            {shopify.orderSupportUrl ? (
              <>
                For orders, shipping and returns, please use{" "}
                <a href={shopify.orderSupportUrl} rel="noopener" className="u-link text-white">
                  store support
                </a>{" "}
                so we can find your order.
              </>
            ) : (
              <>Order support will be handled through the official store once the collection launches.</>
            )}
          </p>
        )}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            Name
          </label>
          <input id="f-name" autoComplete="name" value={fields.name} onChange={set("name")} className={input} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "e-name" : undefined} />
          {errors.name && (
            <p id="e-name" className="mt-2 text-sm text-white">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-email" className={label}>
            Email
          </label>
          <input id="f-email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} className={input} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "e-email" : undefined} />
          {errors.email && (
            <p id="e-email" className="mt-2 text-sm text-white">
              {errors.email}
            </p>
          )}
        </div>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={set("company")} />
      </div>
      <div>
        <label htmlFor="f-message" className={label}>
          Message
        </label>
        <textarea id="f-message" rows={7} value={fields.message} onChange={set("message")} className={input} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "e-message" : undefined} />
        {errors.message && (
          <p id="e-message" className="mt-2 text-sm text-white">
            {errors.message}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={state.kind === "sending"} className="btn btn-solid disabled:cursor-not-allowed disabled:opacity-40">
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-silver">
          {state.kind === "error" ? `Not sent. ${state.message}${configured ? " Please try again." : ""}` : ""}
        </p>
      </div>
    </form>
  );
}
