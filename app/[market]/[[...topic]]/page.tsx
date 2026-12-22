import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import ApplicationForm from "../../../components/ApplicationForm";
import ClientResults from "../../../components/ClientResults";
import CookiePreferences from "../../../components/CookiePreferences";
import BookingButton from "../../../components/BookingButton";
import LocalRates from "../../../components/LocalRates";
import TrainerProfile from "../../../components/TrainerProfile";
import OnlinePlans from "../../../components/OnlinePlans";
import LegacyAnchors from "../../../components/LegacyAnchors";
import { LanguageSwitcher } from "../../../components/Language";
import { getLanguage } from "../../../lib/i18n/server";
import type { Topic } from "../../../lib/i18n";

type Params = {
  params: Promise<{ market: string; topic?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getTopic(pages: Record<Topic, unknown>, topic: string[] = []): Topic {
  if (!topic.length) return "stockholm";
  const key = topic[0];
  if (topic.length > 1 || key === "stockholm" || !Object.hasOwn(pages, key)) notFound();
  return key as Topic;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { landing: { pages } } = await getLanguage();
  const { title, description } = pages[getTopic(pages, (await params).topic)];
  return { title: `${title} | KE Fitness`, description };
}

async function Title({ children }: { children: ReactNode }) {
  const { local, t } = await getLanguage();
  return (
    <div className="max-w-3xl">
      <p className="eyebrow text-neutral-600">KE Fitness · {local?.city ?? t.online.label}</p>
      <h1 className="display mt-5 text-4xl font-semibold sm:text-6xl">{children}</h1>
    </div>
  );
}

async function TopicContent({ topic }: { topic: Topic }) {
  const { t, local, landing } = await getLanguage();
  const { questions } = landing;
  switch (topic) {
    case "stockholm":
      if (!local) return (
        <section className="shell py-12 sm:py-20">
          <Title>{landing.title}</Title>
          <p className="mt-6 max-w-lg leading-7 text-neutral-700">{landing.intro} {t.inRussian}</p>
          <div className="mt-8"><BookingButton /></div>
        </section>
      );
      return (
        <section id={local.id} className="shell py-12 sm:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <Title>{local.title}</Title>
              <div className="mt-8"><BookingButton /></div>
            </div>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              {[...local.services, t.inRussian].map((service) => (
                <li key={service} className="flex items-start gap-3 py-4 text-base leading-6 text-neutral-700">
                  <Check size={17} strokeWidth={1.6} className="mt-1 shrink-0" aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div id={`${local.id}-prices`} className="mt-12 sm:mt-16">
            <h2 className="mb-6 text-2xl font-semibold tracking-[-.035em] sm:text-3xl">{local.prices}</h2>
            <LocalRates />
          </div>
        </section>
      );
    case "stoimost":
      if (!local) return <h1 className="sr-only">{landing.pages.stoimost.title}</h1>;
      return (
        <section className="shell py-12 sm:py-20">
          <Title>{local.priceHeading}</Title>
          <div className="mt-8 sm:mt-12"><LocalRates heading="h2" /></div>
        </section>
      );
    case "rezultaty":
      return (
        <>
          <ClientResults standalone />
          <div className="shell pb-12 sm:pb-20"><BookingButton /></div>
        </>
      );
    case "o-trenere":
      return (
        <section className="py-12 sm:py-20">
          <TrainerProfile standalone>
            <div className="mt-8"><BookingButton /></div>
          </TrainerProfile>
        </section>
      );
    case "voprosy":
      return (
        <section className="shell grid items-start gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <Title>{landing.faqHeading}</Title>
          <div>
            <div className="border-t border-neutral-200">
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-b border-neutral-200" open={question === questions[0][0] || undefined}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg tracking-[-.025em] [&::-webkit-details-marker]:hidden">
                    {question} <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="max-w-lg pb-5 text-sm leading-7 text-neutral-700">{answer}</p>
                </details>
              ))}
            </div>
            <div className="mt-8"><BookingButton /></div>
          </div>
        </section>
      );
    case "zapis":
      return (
        <section className="shell grid items-start gap-8 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <Title>{landing.booking}</Title>
            <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
              {landing.intro}
            </p>
          </div>
          <ApplicationForm plan={local ? "local" : "online"} />
        </section>
      );
  }
}

export default async function ServicePage({ params, searchParams }: Params) {
  const { t, local, mode, landing } = await getLanguage();
  const { market, topic: segments } = await params;
  if (!["stockholm", "online", "tbilisi"].includes(market)) notFound();
  const topic = getTopic(landing.pages, segments);
  // A temporary redirect preserves ad links when a service area changes.
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (Array.isArray(value)) value.forEach((v) => query.append(key, v));
    else if (value !== undefined) query.append(key, value);
  }
  const search = query.size ? "?" + query : "";
  if (market !== mode) {
    const suffix = segments?.length ? "/" + topic : "";
    redirect(`/${mode}${suffix}${search}`);
  }
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f5f3]">
      <header className="border-b border-white/15 bg-[#121212] text-white">
        <div className="shell flex min-h-16 flex-wrap items-center justify-between gap-3 py-4">
          <a href={`/${search}`} className="text-lg font-bold tracking-[-.06em]">KE<span className="font-normal"> Fitness</span></a>
          <p className="order-last w-full text-sm text-white/75 md:order-none md:w-auto">{landing.title}</p>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="flex-1">
        <LegacyAnchors />
        <TopicContent topic={topic} />
        {!local && topic !== "zapis" && <OnlinePlans />}
      </main>
      <footer className="bg-[#121212] text-white">
        <div className="shell flex flex-wrap justify-between gap-4 py-6 text-xs text-white/65">
          <span>© {new Date().getFullYear()} KE Fitness</span>
          <span>{t.inRussian}</span>
          <CookiePreferences />
        </div>
      </footer>
    </div>
  );
}
