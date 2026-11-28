"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { stockholmRates, stockholmTraining, type StockholmRateId } from "../lib/stockholm-training";

export default function StockholmBookingButton({ label = "Записаться на тренировку", rate }: { label?: string; rate?: StockholmRateId }) {
  const [open, setOpen] = useState(false);
  const rateTitle = stockholmRates.find((option) => option.id === rate)?.title;

  return (
    <>
      <button type="button" className="btn btn-dark" aria-label={rateTitle ? `${label}: ${rateTitle}` : undefined} onClick={() => setOpen(true)}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && <ApplicationForm plan={stockholmTraining} initialRate={rate} onClose={() => setOpen(false)} />}
    </>
  );
}
