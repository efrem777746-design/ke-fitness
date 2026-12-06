"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { trackAcceptedLead } from "../lib/ads-measurement";
import { formatStockholmPrice, stockholmRates, stockholmTraining, type StockholmRateId } from "../lib/stockholm-training";

export default function ApplicationForm({ plan, onClose, initialRate, requestTitle }: { plan: string; onClose?: () => void; initialRate?: StockholmRateId; requestTitle?: string }) {
 const isStockholm = plan === stockholmTraining;
 const formTitle = requestTitle ?? (isStockholm ? "Записаться на тренировку" : "Начать сопровождение");
 const dialogLabel = requestTitle ?? (isStockholm ? "Заявка на персональную тренировку" : "Заявка на сопровождение");
 const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
 const [error, setError] = useState("");
 const [contactMethod, setContactMethod] = useState<"messenger" | "email">("messenger");
 const contactMethodId = useId();
 const submitting = useRef(false);
 const rateFieldId = useId();

 async function submitApplication(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (submitting.current) return;
  submitting.current = true;
  setStatus("sending");
  setError("");
  const form = new FormData(event.currentTarget);
  if (isStockholm) {
   const rate = stockholmRates.find((option) => option.id === form.get("stockholmRate"));
   const district = String(form.get("stockholmDistrict") ?? "").trim();
   form.delete("stockholmRate");
   form.delete("stockholmDistrict");
   // Preserve the webhook format: include the district and rate in the existing message.
   const selection = rate ? `Тариф: ${rate.title} — ${formatStockholmPrice(rate.price)} SEK (${rate.term}).` : "";
   const goal = String(form.get("goal") ?? "").trim();
   form.set("goal", [selection, district ? `Район: ${district}` : "", goal].filter(Boolean).join("\n\n"));
  }
  for (const contact of ["email", "messenger"]) {
   if (!form.has(contact)) form.set(contact, "");
  }
  const fallbackError = "Не удалось отправить заявку. Попробуйте ещё раз.";
  let leadId: unknown;
  try {
   const response = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form.entries())) });
   const result: { ok?: boolean; leadId?: string; error?: string } | null = await response.json().catch(() => null);
   if (!response.ok || result?.ok !== true) {
    setError(typeof result?.error === "string" ? result.error : fallbackError);
    setStatus("error");
    submitting.current = false;
    return;
   }
   leadId = result.leadId;
  } catch {
   submitting.current = false;
   setError(fallbackError);
   setStatus("error");
   return;
  }
  setStatus("success");
  if (typeof leadId === "string") trackAcceptedLead(leadId);
 }

 const fields = <>
   {onClose && <button type="button" onClick={onClose} className="absolute right-5 top-5 p-1 text-neutral-500 transition-colors hover:text-black" aria-label="Закрыть форму"><X size={20}/></button>}
   {status === "success" ? <div role="status" className="py-10 pr-8"><p className="eyebrow">Заявка отправлена</p><p className="mt-5 text-2xl font-medium leading-8 tracking-[-.04em]">Спасибо! Я свяжусь с вами в течение 24 часов.</p>{onClose && <button type="button" onClick={onClose} className="btn btn-dark mt-9">Закрыть</button>}</div> : <>
    <p className={onClose ? "eyebrow pr-6" : "eyebrow"}>Заявка · {plan}</p>{onClose && <h2 className="mt-4 text-3xl font-medium tracking-[-.05em]">{formTitle}</h2>}<p className="mt-3 text-sm leading-6 text-neutral-500">{isStockholm ? "Оставьте один контакт. Я пришлю варианты залов и предложу свободное время." : "Оставьте один контакт. Я уточню вашу цель и предложу подходящий формат."}</p>
    <form onSubmit={submitApplication} className="mt-8 space-y-5">
     {isStockholm && <div>
      <label htmlFor={rateFieldId} className="block text-sm font-medium">Тариф</label>
      <select id={rateFieldId} name="stockholmRate" defaultValue={initialRate ?? ""} className="mt-2 w-full border-b border-neutral-300 bg-white py-3 text-sm outline-none transition-colors focus:border-black">
       <option value="">Без выбора тарифа</option>
       {stockholmRates.map((rate) => <option key={rate.id} value={rate.id}>{rate.title} — {formatStockholmPrice(rate.price)} SEK</option>)}
      </select>
     </div>}
     <label className="block text-sm font-medium">Имя<input required name="name" autoComplete="name" className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
     <div>
      <label htmlFor={contactMethodId} className="block text-sm font-medium">Как с вами связаться?</label>
      <select id={contactMethodId} value={contactMethod} onChange={(event) => setContactMethod(event.target.value === "email" ? "email" : "messenger")} className="mt-2 w-full border-b border-neutral-300 bg-white py-3 text-sm outline-none transition-colors focus:border-black">
       <option value="messenger">Telegram или WhatsApp</option>
       <option value="email">E-mail</option>
      </select>
     </div>
     {contactMethod === "email"
      ? <label className="block text-sm font-medium">Ваш e-mail<input key="email" required name="email" type="email" autoComplete="email" className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
      : <label className="block text-sm font-medium">Ваш Telegram или WhatsApp<input key="messenger" required name="messenger" placeholder="@имя или номер с кодом страны" className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>}
     {isStockholm && <label className="block text-sm font-medium">Удобный район <span className="font-normal text-neutral-400">(необязательно)</span><input name="stockholmDistrict" maxLength={100} className="mt-2 w-full border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>}
     <label className="block text-sm font-medium">Цель <span className="font-normal text-neutral-400">(необязательно)</span><textarea name="goal" rows={3} className="mt-2 w-full resize-none border-b border-neutral-300 bg-transparent px-0 py-3 outline-none transition-colors focus:border-black" /></label>
     <input type="hidden" name="plan" value={plan}/>
     {status === "error" && <p role="alert" className="text-sm text-red-700">{error}</p>}
     <button disabled={status === "sending"} className="btn btn-dark w-full disabled:cursor-wait disabled:opacity-60">{status === "sending" ? "Отправляем…" : "Отправить заявку"}</button>
    </form>
   </>}
 </>;

 if (!onClose) return <div className="w-full max-w-xl border border-neutral-200 bg-white p-6 text-[#171717] sm:p-9">{fields}</div>;

 return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-5 py-6" role="dialog" aria-modal="true" aria-label={dialogLabel}>
  <div className="relative max-h-full w-full max-w-md overflow-y-auto bg-white p-7 text-[#171717] shadow-2xl sm:p-9">{fields}</div>
 </div>;
}
