import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import ApplicationForm from "../../../components/ApplicationForm";
import ClientResults from "../../../components/ClientResults";
import CookiePreferences from "../../../components/CookiePreferences";
import StockholmBookingButton from "../../../components/StockholmBookingButton";
import StockholmRates from "../../../components/StockholmRates";
import TrainerProfile from "../../../components/TrainerProfile";
import { stockholmServices, stockholmTraining } from "../../../lib/stockholm-training";

const pages = {
  "": { title: stockholmTraining, description: "Индивидуальные тренировки в зале, дома и на улице на русском языке." },
  stoimost: { title: "Стоимость очных тренировок", description: "Цены на разовую персональную тренировку и пакеты из 8 и 12 занятий в Стокгольме." },
  rezultaty: { title: "Результаты моих клиентов", description: "Фотографии из галереи результатов клиентов KE Fitness." },
  "o-trenere": { title: "Константин Ефремов — персональный тренер", description: "Опыт, спорт и профессиональное образование тренера KE Fitness." },
  voprosy: { title: "Частые вопросы о тренировках", description: "Где проходят очные занятия в Стокгольме и на каком языке." },
  zapis: { title: "Записаться на тренировку", description: "Форма записи на очную персональную тренировку в Стокгольме." },
} as const;

const questions = [
  ["Где проходят тренировки?", "В Стокгольме можно заниматься в тренажёрном зале, дома или на улице."],
  ["На каком языке проходят занятия?", "Я провожу тренировки на русском языке."],
  ["С какой целью можно обратиться?", "Можно работать над снижением веса, набором мышечной массы или техникой упражнений. Тренировки индивидуальные."],
  ["Как записаться на тренировку?", "Нажмите «Записаться на тренировку» и оставьте контакты. Я свяжусь с вами, чтобы обсудить детали."],
] as const;

type Params = { params: Promise<{ topic?: string[] }> };
type Topic = keyof typeof pages;

export function generateStaticParams() {
  return Object.keys(pages).map((key) => ({ topic: key ? [key] : [] }));
}

function getTopic(topic: string[] = []): Topic {
  const key = topic[0] ?? "";
  if (topic.length > 1 || !Object.hasOwn(pages, key)) notFound();
  return key as Topic;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { title, description } = pages[getTopic((await params).topic)];
  return { title: `${title} | KE Fitness`, description };
}

function Title({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow text-neutral-600">KE Fitness · Стокгольм</p>
      <h1 className="display mt-5 text-4xl font-semibold sm:text-6xl">{children}</h1>
    </div>
  );
}

function TopicContent({ topic }: { topic: Topic }) {
  switch (topic) {
    case "":
      return (
        <section className="shell py-12 sm:py-20">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <Title>{stockholmTraining}</Title>
              <div className="mt-8"><StockholmBookingButton /></div>
            </div>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              {stockholmServices.map((service) => (
                <li key={service} className="flex items-start gap-3 py-4 text-base leading-6 text-neutral-700">
                  <Check size={17} strokeWidth={1.6} className="mt-1 shrink-0" aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div id="stockholm-prices" className="mt-12 sm:mt-16">
            <h2 className="mb-6 text-2xl font-semibold tracking-[-.035em] sm:text-3xl">Стоимость очных тренировок</h2>
            <StockholmRates />
          </div>
        </section>
      );
    case "stoimost":
      return (
        <section className="shell py-12 sm:py-20">
          <Title>Стоимость очных тренировок в Стокгольме</Title>
          <div className="mt-8 sm:mt-12"><StockholmRates heading="h2" /></div>
        </section>
      );
    case "rezultaty":
      return (
        <>
          <ClientResults standalone />
          <div className="shell pb-12 sm:pb-20"><StockholmBookingButton /></div>
        </>
      );
    case "o-trenere":
      return (
        <section className="py-12 sm:py-20">
          <TrainerProfile standalone>
            <div className="mt-8"><StockholmBookingButton /></div>
          </TrainerProfile>
        </section>
      );
    case "voprosy":
      return (
        <section className="shell grid items-start gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <Title>Частые вопросы об очных тренировках</Title>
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
            <div className="mt-8"><StockholmBookingButton /></div>
          </div>
        </section>
      );
    case "zapis":
      return (
        <section className="shell grid items-start gap-8 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <Title>Записаться на тренировку</Title>
            <p className="mt-6 max-w-md text-base leading-7 text-neutral-700">
              Индивидуальное занятие с Константином Ефремовым в Стокгольме.
            </p>
          </div>
          <ApplicationForm plan={stockholmTraining} />
        </section>
      );
  }
}

export default async function StockholmPage({ params }: Params) {
  const topic = getTopic((await params).topic);
  return (
    <div className="flex min-h-screen flex-col bg-[#f5f5f3]">
      <header className="border-b border-white/15 bg-[#121212] text-white">
        <div className="shell flex min-h-16 flex-wrap items-center justify-between gap-3 py-4">
          <a href="/" className="text-lg font-bold tracking-[-.06em]">KE<span className="font-normal"> Fitness</span></a>
          <p className="text-sm text-white/75">Персональные тренировки в Стокгольме</p>
        </div>
      </header>
      <main className="flex-1"><TopicContent topic={topic} /></main>
      <footer className="bg-[#121212] text-white">
        <div className="shell flex flex-wrap justify-between gap-4 py-6 text-xs text-white/65">
          <span>© {new Date().getFullYear()} KE Fitness</span>
          <CookiePreferences />
        </div>
      </footer>
    </div>
  );
}
