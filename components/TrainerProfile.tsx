"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useLanguage } from "./Language";

export default function TrainerProfile({ standalone = false, children }: { standalone?: boolean; children?: ReactNode }) {
  const { t: { about } } = useLanguage();
  const Heading = standalone ? "h1" : "h2";
  return (
    <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div className={`relative aspect-[4/5] overflow-hidden bg-neutral-200 ${standalone ? "order-1" : ""}`}>
        <Image src="/images/about-stainless.png" alt={about.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[52%_38%]"/>
      </div>
      <div>
        <p className="eyebrow">{about.label}</p>
        <Heading className="display mt-5 text-5xl font-semibold sm:text-7xl">{about.name[0]}<br/>{about.name[1]}</Heading>
        <p className="mt-5 text-lg font-medium">{about.role}</p>
        <p className="mt-9 max-w-lg text-base leading-8 text-neutral-600">{about.bio}</p>
        <ul className="mt-8 max-w-lg border-t border-neutral-200">
          {about.facts.map((fact) => <li key={fact} className="flex gap-3 border-b border-neutral-200 py-3 text-sm leading-6 text-neutral-700"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400"/>{fact}</li>)}
        </ul>
        {children}
      </div>
    </div>
  );
}
