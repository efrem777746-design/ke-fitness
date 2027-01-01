"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { trackAcceptedLead } from "../lib/ads-measurement";
import { useLanguage } from "./Language";
import { plans } from "../lib/online-plans";
import type { Plan } from "../lib/i18n/server";

export default function ApplicationForm({ plan, onClose, initialRate }: { plan: Plan | "online"; onClose?: () => void; initialRate?: string }) {
 const { t, planNames, local } = useLanguage();
 const { form: copy } = t;
 const training = plan === "local" ? local : null;
 const offer = plan === "workout" || plan === "nutrition" ? t.programs[plan] : null;
 const planLabel = plan === "online" ? t.online.label : plan === "local" ? training?.title :
   plan === "workout" || plan === "nutrition" ? t.programs[plan].name : t.online[plan].name;
 const formTitle = offer?.requestTitle ?? (training ? training.book : copy.start);
 const dialogLabel = offer?.requestTitle ?? (training ? copy.training : copy.coaching);
 const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
 const [error, setError] = useState<"missing" | "invalid" | "failure" | "unavailable">("failure");
 const [contactMethod, setContactMethod] = useState<"messenger" | "email">("messenger");
 const contactMethodId = useId();
 const submitting = useRef(false);
 const rateFieldId = useId();

 async function submitApplication(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (submitting.current) return;
  submitting.current = true;
  setStatus("sending");
  const form = new FormData(event.currentTarget);
  if (training) {
   const rate = training.rates.find((option) => option.id === form.get("localRate"));
   const district = String(form.get("localDistrict") ?? "").trim();
   form.delete("localRate");
   form.delete("localDistrict");
   // Preserve the webhook format: include the district and rate in the existing message.
   const selection = rate?.selection;
   const goal = String(form.get("goal") ?? "").trim();
   form.set("goal", [selection, district ? `Район: ${district}` : "", goal].filter(Boolean).join("\n\n"));
  }
  for (const contact of ["email", "messenger"]) {
   if (!form.has(contact)) form.set(contact, "");
  }
  let leadId: unknown;
  try {
   const response = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form.entries())) });
   const result: { ok?: boolean; leadId?: string } | null = await response.json().catch(() => null);
   if (!response.ok || result?.ok !== true) {
    setError(response.status === 503 ? "unavailable" :
      response.status === 400 ? (form.get("email") && String(form.get("name")).trim() ? "invalid" : "missing") : "failure");
    setStatus("error");
    submitting.current = false;
    return;
   }
   leadId = result.leadId;
  } catch {
   submitting.current = false;
   setError("failure");
   setStatus("error");
   return;
  }
  setStatus("success");
  if (typeof leadId === "string") trackAcceptedLead(leadId);
 }

 const fields = <>
   {onClose && <button type="button" onClick={onClose} className="absolute right-5 top-5 rounded-full p-1" data-accent="peach" aria-label={copy.closeForm}><X size={20}/></button>}
   {status === "success" ? <div role="status" className="py-10 pr-8"><p className="eyebrow">{copy.sent}</p><p className="mt-5 text-2xl font-medium leading-8 tracking-[-.04em]">{copy.thanks}</p>{onClose && <button type="button" onClick={onClose} className="btn mt-9" data-accent="mint">{copy.close}</button>}</div> : <>
    <p className={onClose ? "eyebrow pr-6" : "eyebrow"}>{copy.request} · {planLabel}</p>{onClose && <h2 className="mt-4 text-3xl font-medium tracking-[-.05em]">{formTitle}</h2>}<p className="mt-3 text-sm leading-6 text-neutral-500">{training ? copy.localIntro : copy.onlineIntro}</p>
    <form onSubmit={submitApplication}
     onInvalid={(event) => {
       const field = event.target;
       if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity(field.validity.typeMismatch ? copy.invalid : copy.required);
     }}
     onInput={(event) => {
       if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) event.target.setCustomValidity("");
     }}
     className="mt-8 space-y-5">
     {plan === "online" && <div>
      <label htmlFor={rateFieldId} className="block text-sm font-medium">{copy.rate}</label>
      <select id={rateFieldId} name="plan" required defaultValue="" className="mt-2 w-full border-b border-neutral-300 bg-white py-3 text-sm outline-none transition-colors focus:border-black">
       <option value="" disabled>{t.choose}</option>
       {plans.map(({ id, price }) => <option key={id} value={planNames[id]}>{t.online[id].name} — {price} €</option>)}
      </select>
     </div>}
     {training && training.rates.length > 0 && <div>
      <label htmlFor={rateFieldId} className="block text-sm font-medium">{copy.rate}</label>
      <select id={rateFieldId} name="localRate" defaultValue={initialRate ?? ""} className="mt-2 w-full border-b border-neutral-300 bg-white py-3 text-sm outline-none transition-colors focus:border-black">
       <option value="">{copy.noRate}</option>
       {training.rates.map((rate) => <option key={rate.id} value={rate.id}>{rate.short} — {rate.amounts.map(({ amount, currency }) => amount + " " + currency).join(" / ")}</option>)}
      </select>
     </div>}
     <label className="block text-sm font-medium">{copy.name}<input required name="name" autoComplete="name" className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
     <div>
      <label htmlFor={contactMethodId} className="block text-sm font-medium">{copy.method}</label>
      <select id={contactMethodId} value={contactMethod} onChange={(event) => setContactMethod(event.target.value === "email" ? "email" : "messenger")} className="mt-2 w-full border-b border-neutral-300 bg-white py-3 text-sm outline-none transition-colors focus:border-black">
       <option value="messenger">{copy.messenger}</option>
       <option value="email">{copy.email}</option>
      </select>
     </div>
     {contactMethod === "email"
      ? <label className="block text-sm font-medium">{copy.yourEmail}<input key="email" required name="email" type="email" autoComplete="email" className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
      : <label className="block text-sm font-medium">{copy.yourMessenger}<input key="messenger" required name="messenger" placeholder={copy.placeholder} className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>}
     {training?.showDistrict && <label className="block text-sm font-medium">{copy.district} <span className="font-normal text-neutral-400">{copy.optional}</span><input name="localDistrict" maxLength={100} className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>}
     <label className="block text-sm font-medium">{copy.goal} <span className="font-normal text-neutral-400">{copy.optional}</span><textarea name="goal" rows={3} className="mt-2 w-full resize-none border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
     {plan !== "online" && <input type="hidden" name="plan" value={planNames[plan]}/>}
     {status === "error" && <p role="alert" className="text-sm text-red-700">{copy[error]}</p>}
     <button disabled={status === "sending"} data-accent={plan} className="btn w-full disabled:cursor-wait disabled:opacity-60">{status === "sending" ? copy.sending : copy.submit}</button>
    </form>
   </>}
 </>;

 if (!onClose) return <div className="w-full max-w-xl border border-neutral-200 bg-white p-6 text-[#171717] sm:p-9">{fields}</div>;

 return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-5 py-6" role="dialog" aria-modal="true" aria-label={dialogLabel}>
  <div className="relative max-h-full w-full max-w-md overflow-y-auto bg-white p-7 text-[#171717] shadow-2xl sm:p-9">{fields}</div>
 </div>;
}
