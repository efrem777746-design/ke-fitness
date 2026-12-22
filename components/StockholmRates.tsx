"use client";

import { useLanguage } from "./Language";
import { formatStockholmPrice, stockholmRates } from "../lib/stockholm-training";
import StockholmBookingButton from "./StockholmBookingButton";

export default function StockholmRates({ heading: Heading = "h3" }: { heading?: "h2" | "h3" | "h4" }) {
  const { t } = useLanguage();
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {stockholmRates.map((rate) => (
        <li key={rate.id} className="flex flex-col items-start rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <Heading className="text-xl font-medium tracking-[-.03em]">{t.stockholm.rates[rate.id].title}</Heading>
          <p className="mt-5 flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-[-.055em]">{formatStockholmPrice(rate.price)}</span>
            <span className="text-sm font-medium">SEK</span>
          </p>
          <p className="mb-6 mt-3 text-sm leading-6 text-neutral-600">{t.stockholm.rates[rate.id].term}</p>
          <div className="mt-auto">
            <StockholmBookingButton rate={rate.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}
