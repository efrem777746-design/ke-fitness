"use client";

import { useState } from "react";
import { ArrowDownRight, Check } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { useLanguage } from "./Language";
import { plans } from "../lib/online-plans";

export default function OnlinePlans() {
 const { t } = useLanguage();
 const [selectedPlan, setSelectedPlan] = useState<typeof plans[number]["id"] | null>(null);
 return (
  <section id="plans" className="bg-[#171717] py-28 text-white sm:py-40">
   <div className="shell">
    <div className="flex flex-col justify-between gap-7 md:flex-row">
     <div>
      <p className="eyebrow text-white/50">{t.online.label}</p>
      <h2 className="display mt-5 text-5xl font-semibold sm:text-7xl">{t.online.title[0]}<br/>{t.online.title[1]}</h2>
     </div>
     <p className="max-w-xs self-end text-sm leading-6 text-white/55">{t.online.intro}</p>
    </div>
    <div className="mt-16 grid gap-4 lg:grid-cols-3">
     {plans.map(({ id, price, featured }) => {
      const plan = t.online[id];
      return (
      <article
       key={id}
       className={`flex min-h-[500px] flex-col rounded-2xl border p-7 sm:p-9 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 ${featured ? "border-white bg-white text-[#171717]" : "border-[#74787c] bg-[#36393d] text-white"}`}
      >
       <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl">{plan.name}</h3>
        {featured && <span className="rounded-full bg-[#171717] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">{t.online.popular}</span>}
       </div>
       <p className="mt-8 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="whitespace-nowrap"><span className="text-5xl tracking-[-.06em]">{price}</span> <span className="text-base font-medium">€</span></span>
        <span className="text-sm">{plan.period}</span>
       </p>
       <div className="mt-8">
        <ul className="space-y-3">
         {plan.items.map((item) => (
          <li key={item} className={`flex gap-3 text-sm leading-5 ${featured ? "text-neutral-700" : "text-white/85"}`}>
           <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6}/>
           {item}
          </li>
         ))}
        </ul>
        {"audience" in plan && <p className={`mt-6 border-t pt-4 text-sm leading-6 ${featured ? "border-neutral-200 text-neutral-700" : "border-white/15 text-white/85"}`}>{plan.audience}</p>}
       </div>
       <div className="mt-auto pt-6">
        <button type="button" onClick={() => setSelectedPlan(id)} className={`btn w-full ${featured ? "btn-dark" : "border border-white/60 text-white hover:bg-white/10"}`}>
         {t.choose} <ArrowDownRight size={16}/>
        </button>
       </div>
      </article>
      );
     })}
    </div>
   </div>
   {selectedPlan && <ApplicationForm plan={selectedPlan} onClose={() => setSelectedPlan(null)} />}
  </section>
 );
}
