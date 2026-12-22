"use client";

import { useLanguage } from "./Language";
import BookingButton from "./BookingButton";

export default function LocalRates({ heading: Heading = "h3" }: { heading?: "h2" | "h3" | "h4" }) {
  const { local } = useLanguage();
  if (!local) return null;
  if (!local.rates.length) return (
    <div className="space-y-5">
      <p className="text-neutral-700">{local.askPrice}</p>
      <BookingButton />
    </div>
  );
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {local.rates.map((rate) => (
        <li key={rate.id} className="flex flex-col items-start rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
          <Heading className="text-xl font-medium tracking-[-.03em]">{rate.title}</Heading>
          <div className="mt-5">
            {rate.amounts.map(({ amount, currency }) => (
              <p key={currency} className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-[-.055em]">{amount}</span>
                <span className="text-sm font-medium">{currency}</span>
              </p>
            ))}
          </div>
          <p className="mb-6 mt-3 text-sm leading-6 text-neutral-600">{rate.term}</p>
          <div className="mt-auto">
            <BookingButton rate={rate.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}
