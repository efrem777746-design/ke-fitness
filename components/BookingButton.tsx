"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { useLanguage } from "./Language";


export default function BookingButton({ rate }: { rate?: string }) {
  const [open, setOpen] = useState(false);
  const { t, local, landing } = useLanguage();
  if (!local) return <a className="btn" data-accent="online" href="#plans">{landing.action} <ArrowUpRight size={16} aria-hidden="true" /></a>;
  const label = rate ? t.choose : local.book;
  const index = local.rates.findIndex((item) => item.id === rate);
  const rateTitle = local.rates[index]?.title;
  const accent = ["sky", "lime", "peach"][index] ?? "sky";

  return (
    <>
      <button type="button" className="btn" data-accent={accent} aria-label={rateTitle ? `${label}: ${rateTitle}` : undefined} onClick={() => setOpen(true)}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && <ApplicationForm plan="local" initialRate={rate} onClose={() => setOpen(false)} />}
    </>
  );
}
