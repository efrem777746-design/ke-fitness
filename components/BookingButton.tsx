"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { useLanguage } from "./Language";


export default function BookingButton({ rate }: { rate?: string }) {
  const [open, setOpen] = useState(false);
  const { t, local, landing } = useLanguage();
  if (!local) return <a className="btn btn-dark" href="#plans">{landing.action} <ArrowUpRight size={16} aria-hidden="true" /></a>;
  const label = rate ? t.choose : local.book;
  const rateTitle = local.rates.find((item) => item.id === rate)?.title;

  return (
    <>
      <button type="button" className="btn btn-dark" aria-label={rateTitle ? `${label}: ${rateTitle}` : undefined} onClick={() => setOpen(true)}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && <ApplicationForm plan="local" initialRate={rate} onClose={() => setOpen(false)} />}
    </>
  );
}
