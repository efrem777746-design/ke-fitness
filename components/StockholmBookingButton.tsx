"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ApplicationForm from "./ApplicationForm";
import { stockholmTraining } from "../lib/stockholm-training";

export default function StockholmBookingButton({ label = "Записаться на тренировку" }: { label?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="btn btn-dark" onClick={() => setOpen(true)}>
        {label} <ArrowUpRight size={16} aria-hidden="true" />
      </button>
      {open && <ApplicationForm plan={stockholmTraining} onClose={() => setOpen(false)} />}
    </>
  );
}
