"use client";

import Image from "next/image";
import ApplicationForm from "../components/ApplicationForm";
import ClientResults from "../components/ClientResults";
import CookiePreferences from "../components/CookiePreferences";
import StockholmRates from "../components/StockholmRates";
import TrainerProfile from "../components/TrainerProfile";
import { trackContactClick } from "../lib/ads-measurement";
import { LanguageSwitcher, useLanguage } from "../components/Language";
import type { Plan } from "../lib/i18n/server";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, Dumbbell, MessageCircle, Play, Salad, ScanLine, TrendingUp } from "lucide-react";
import { useState } from "react";

const images = { hero: "/images/hero.png", contact: "/images/contact-training.jpg" };

const benefitIcons = [Dumbbell, Salad, TrendingUp, Play, MessageCircle, ScanLine];
const plans = [
  { id: "start", price: 100, featured: false },
  { id: "full", price: 150, featured: true },
  { id: "quarter", price: 400, featured: false },
] as const;
const programOffers = [
  { id: "workout", price: 50 },
  { id: "nutrition", price: 50 },
] as const;
const rise = { hidden:{opacity:0,y:22}, show:{opacity:1,y:0} };

export default function Home() {
 const [open,setOpen]=useState<number|null>(0);
 const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
 const { t } = useLanguage();
 const benefits = t.approach.benefits.map(([title, text], i) => ({ Icon: benefitIcons[i], title, text }));
 return <main
  onClickCapture={(event) => trackContactClick(event.target)}
  onAuxClickCapture={(event) => { if (event.button === 1) trackContactClick(event.target); }}
 >
  <section className="bg-[#121212] text-white">
   <nav className="shell">
    <div className="flex items-center justify-between border-b border-white/15 py-4 sm:py-6">
     <a href="#top" className="text-lg font-bold tracking-[-.06em]">KE<span className="font-normal"> Fitness</span></a>
     <div className="-my-2 flex items-center gap-5">
      <LanguageSwitcher />
      <a href="#contact" className="hidden text-sm text-white/80 sm:block">{t.contact} <ArrowUpRight className="inline h-4 w-4"/></a>
     </div>
    </div>
   </nav>
   <div className="shell">
    <div className="grid items-center gap-6 py-7 md:grid-cols-[1.08fr_1fr] md:gap-9 md:py-10 lg:gap-14">
     <motion.div initial="hidden" animate="show" transition={{ staggerChildren: .1 }} className="min-w-0">
      <motion.p variants={rise} transition={{ duration: .65 }} className="eyebrow text-white/70">
       {t.hero.trainer}
      </motion.p>
      <motion.h1 variants={rise} transition={{ duration: .7 }} className="display mt-4 text-[clamp(2.75rem,8vw,4.25rem)] font-semibold sm:mt-5 md:text-[clamp(3.125rem,7.2vw,7rem)]">
       {t.hero.slogan[0]}<br/>{t.hero.slogan[1]}
      </motion.h1>
      <motion.p variants={rise} transition={{ duration: .7 }} className="mt-5 max-w-md text-base leading-7 text-white/80 md:mt-7 md:text-lg">
       {t.hero.intro} {t.inRussian}
      </motion.p>
      <motion.div variants={rise} transition={{ duration: .7 }} className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-3 md:mt-8">
       <a className="btn btn-light !px-4" href="#plans">{t.hero.online} <ArrowDownRight size={17} className="shrink-0" aria-hidden="true" /></a>
       <a className="btn !px-3 border border-[#a3a3a3] bg-[#a3a3a3] text-center leading-tight text-[#171717] hover:bg-[#b8b8b8]" href="#stockholm">
        {t.stockholm.title} <ArrowDownRight size={17} className="shrink-0" aria-hidden="true" />
       </a>
       <a className="btn !px-3 border border-white/45 bg-black text-center leading-tight text-white hover:bg-neutral-900" href="#programs">
        {t.programs.title} <ArrowDownRight size={17} className="shrink-0" aria-hidden="true" />
       </a>
      </motion.div>
     </motion.div>
     <div className="relative h-[clamp(13.5rem,65vw,23rem)] overflow-hidden rounded-2xl bg-neutral-900 md:h-[clamp(26rem,58vw,37rem)] lg:h-[min(74svh,41rem)]">
      <Image src={images.hero} alt={t.hero.alt} fill priority sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, calc(100vw - 40px)" className="object-cover object-[50%_66%] md:object-[50%_61%]" />
     </div>
    </div>
   </div>
  </section>

  <section id="stockholm" aria-labelledby="stockholm-title" className="border-b border-neutral-200 bg-[#f5f5f3] py-20 sm:py-28">
   <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
    <div>
     <h2 id="stockholm-title" className="display text-4xl font-semibold sm:text-6xl">
      {t.stockholm.title}
     </h2>
     <button type="button" className="btn btn-dark mt-8" onClick={() => setSelectedPlan("stockholm")}>
      {t.stockholm.book} <ArrowUpRight size={16} aria-hidden="true" />
     </button>
    </div>
    <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
     {[...t.stockholm.services, t.inRussian].map((service) => (
      <li key={service} className="flex items-start gap-3 py-4 text-base leading-6 text-neutral-700">
       <Check size={17} strokeWidth={1.6} className="mt-1 shrink-0" aria-hidden="true" />
       {service}
      </li>
     ))}
    </ul>
   </div>
   <div id="stockholm-prices" className="shell mt-12 sm:mt-16">
    <h3 className="mb-6 text-2xl font-semibold tracking-[-.035em] sm:text-3xl">{t.stockholm.prices}</h3>
    <StockholmRates heading="h4" />
   </div>
  </section>

  <section className="shell py-28 sm:py-40"><div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow">{t.approach.label}</p><h2 className="display mt-5 text-5xl font-semibold sm:text-7xl">{t.approach.title[0]}<br/>{t.approach.title[1]}</h2></div><p className="max-w-xl self-end text-lg leading-8 text-neutral-600">{t.approach.intro}</p></div>
   <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3">{benefits.map(({Icon,title,text},i)=><motion.article key={title} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={rise} transition={{delay:i*.06,duration:.55}} className="min-h-64 px-0 py-8 sm:px-7 sm:py-10 lg:px-9"><Icon strokeWidth={1.4} className="h-6 w-6"/><h3 className="mt-14 text-xl font-medium tracking-[-.03em]">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-neutral-500">{text}</p></motion.article>)}</div>
  </section>

  <ClientResults/>

  <section id="about" className="bg-[#f5f5f3] py-20 sm:py-28">
   <TrainerProfile>
    <a href="#contact" className="mt-10 inline-flex items-center gap-2 border-b border-black pb-1 text-sm font-semibold">{t.about.discuss} <ArrowUpRight size={16}/></a>
   </TrainerProfile>
  </section>

  <section className="shell py-28 sm:py-40"><div className="max-w-3xl"><p className="eyebrow">{t.process.label}</p><h2 className="display mt-5 text-5xl font-semibold sm:text-7xl">{t.process.title[0]}<br/>{t.process.title[1]}</h2></div><div className="mt-20 border-t border-neutral-200">{t.process.steps.map((step,i)=><motion.div initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.05}} className="group flex items-center justify-between border-b border-neutral-200 py-6 sm:py-8" key={step}><span className="w-14 text-xs text-neutral-400">0{i+1}</span><h3 className="mr-auto text-xl tracking-[-.03em] sm:text-3xl">{step}</h3><ArrowDownRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" strokeWidth={1.3}/></motion.div>)}</div></section>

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
       className={`flex min-h-[500px] flex-col rounded-2xl border p-7 sm:p-9 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 ${featured ? "border-white bg-white text-[#171717]" : "border-white/15 bg-white/[.045]"}`}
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
          <li key={item} className={`flex gap-3 text-sm leading-5 ${featured ? "text-neutral-700" : "text-white/70"}`}>
           <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6}/>
           {item}
          </li>
         ))}
        </ul>
        {"audience" in plan && <p className={`mt-6 border-t pt-4 text-sm leading-6 ${featured ? "border-neutral-200 text-neutral-700" : "border-white/15 text-white/70"}`}>{plan.audience}</p>}
       </div>
       <div className="mt-auto pt-6">
        <button type="button" onClick={() => setSelectedPlan(id)} className={`btn w-full ${featured ? "btn-dark" : "border border-white/30 text-white"}`}>
         {t.choose} <ArrowDownRight size={16}/>
        </button>
       </div>
      </article>
      );
     })}
    </div>
   </div>
  </section>

  <section id="programs" aria-labelledby="programs-title" className="border-b border-neutral-200 bg-[#f5f5f3] py-20 sm:py-28">
   <div className="shell">
    <p className="eyebrow">{t.programs.label}</p>
    <h2 id="programs-title" className="display mt-5 max-w-3xl text-4xl font-semibold sm:text-6xl">{t.programs.title}</h2>
    <p className="mt-6 text-base leading-7 text-neutral-600">{t.programs.intro}</p>
    <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2">
     {programOffers.map(({ id, price }) => {
      const offer = t.programs[id];
      return (
      <article key={id} className="flex flex-col items-start rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
       <h3 className="text-xl font-medium tracking-[-.03em]">{offer.name}</h3>
       <p className="mt-5 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-[-.055em]">{price}</span>
        <span className="text-sm font-medium">€</span>
       </p>
       <p className="mb-6 mt-3 max-w-sm text-sm leading-6 text-neutral-600">{offer.description}</p>
       <button type="button" aria-label={`${t.programs.request}: ${offer.name}`} onClick={() => setSelectedPlan(id)} className="btn btn-dark mt-auto">
        {t.programs.request} <ArrowUpRight size={16} aria-hidden="true"/>
       </button>
      </article>
      );
     })}
    </div>
   </div>
  </section>

  <section className="shell py-28 sm:py-40"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">{t.faq.label}</p><h2 className="display mt-5 text-5xl font-semibold sm:text-7xl">{t.faq.title[0]}<br/>{t.faq.title[1]}</h2></div><div className="border-t border-neutral-200">{t.faq.items.map(([q,a],i)=><div className="border-b border-neutral-200" key={q}><button onClick={()=>setOpen(open===i?null:i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg tracking-[-.025em] sm:text-xl"><span>{q}</span><ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${open===i?"rotate-180":""}`}/></button><AnimatePresence>{open===i&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="max-w-xl pb-6 text-sm leading-7 text-neutral-500">{a}</p></motion.div>}</AnimatePresence></div>)}</div></div></section>

  <section id="contact" className="bg-black text-white">
   <div className="shell">
    <div className="flex flex-col gap-8 py-10 sm:gap-10 sm:py-14">
     <div className="flex items-center justify-between">
      <span className="font-bold tracking-[-.06em]">KE Fitness</span>
      <span className="text-xs text-white/60">{t.footer.world}</span>
     </div>
     <div className="grid items-center gap-8 md:grid-cols-[1fr_.9fr] md:gap-10 lg:gap-16">
      <div>
       <p className="eyebrow text-white/65">{t.footer.label}</p>
       <h2 className="display mt-5 max-w-3xl text-6xl font-semibold sm:text-7xl lg:text-8xl">{t.footer.title[0]}<br/>{t.footer.title[1]}</h2>
       <p className="mt-7 max-w-md leading-7 text-white/75">{t.footer.intro}</p>
       <div className="mt-9 flex flex-wrap gap-3">
        <a className="btn btn-light" href="https://t.me/efremovtrainer" target="_blank">Telegram <ArrowUpRight size={16}/></a>
        <a className="btn border border-white/35 bg-white/10 text-white" href="https://instagram.com/efremovtrainer" target="_blank">Instagram <ArrowUpRight size={16}/></a>
        <a className="btn border border-white/35 bg-white/10 text-white" href="mailto:efrem77.7735@gmail.com">{t.footer.email} <ArrowUpRight size={16}/></a>
       </div>
      </div>
      <div className="relative aspect-[4/5] w-full max-w-[440px] justify-self-center overflow-hidden rounded-2xl bg-neutral-900 md:justify-self-end">
       <Image
        src={images.contact}
        alt={t.footer.alt}
        fill
        sizes="(min-width: 1024px) 440px, (min-width: 768px) 44vw, (min-width: 480px) 440px, calc(100vw - 40px)"
        className="object-cover object-center"
       />
      </div>
     </div>
     <footer className="flex flex-col justify-between gap-4 border-t border-white/20 pt-5 text-xs text-white/60 sm:flex-row">
      <span>© {new Date().getFullYear()} KE Fitness</span>
      <CookiePreferences/>
     </footer>
    </div>
   </div>
  </section>
  {selectedPlan && <ApplicationForm plan={selectedPlan} onClose={() => setSelectedPlan(null)}/>}
 </main>;
}
