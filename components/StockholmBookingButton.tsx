"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { useLanguage } from "./Language";
import type { StockholmRateId } from "../lib/stockholm-training";

export default function StockholmBookingButton({ rate }: { rate?: StockholmRateId }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const label = rate ? t.choose : t.stockholm.book;
  const rateTitle = rate && t.stockholm.rates[rate].title;

  return (
    <>
      <button type="button" className="btn btn-dark" aria-label={rateTitle ? `${label}: ${rateTitle}` : undefined} onClick={() => setOpen(true)}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && <ApplicationForm plan="stockholm" initialRate={rate} onClose={() => setOpen(false)} />}
    </>
  );
}
