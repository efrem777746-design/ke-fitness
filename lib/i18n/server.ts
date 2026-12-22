import { cookies } from "next/headers";
import { cache } from "react";
import { languageCookie, locales, type Locale, type Messages } from ".";
import { siteMode, tbilisi, whatsappNumber, type SiteMode } from "../site-config";
import { stockholmPricing, tbilisiPricing } from "../local-training";
import ru from "./ru.json";
import en from "./en.json";
import ka from "./ka.json";

const translations: Record<Locale, Messages> = { ru, en, ka };

// Only send the active offer to the browser. The webhook keeps Russian plan names.
function localOffer(mode: SiteMode, locale: Locale, messages: Messages) {
  const { stockholm, modes } = messages;
  if (mode === "online") return null;
  const shared = {
    book: stockholm.book, prices: stockholm.prices, faqHeading: stockholm.faqHeading,
    language: stockholm.language, questions: stockholm.questions,
  };
  if (mode === "stockholm") {
    return {
      ...shared, id: mode, title: stockholm.title, city: stockholm.city,
      services: stockholm.services, bookingIntro: stockholm.bookingIntro,
      priceHeading: stockholm.priceHeading, askPrice: "", showDistrict: true,
      venues: [[stockholm.where, stockholm.services[0]]],
      formIntro: messages.form.localIntro, rates: stockholmPricing(messages, ru),
      planName: ru.stockholm.title,
    };
  }
  const city = modes.tbilisi;
  const venues = tbilisi.venues.map((item) => item[locale]);
  return {
    ...shared, id: mode, title: city.title, city: city.city,
    services: [...venues, ...tbilisi.conditions.map((item) => item[locale])],
    bookingIntro: city.intro, priceHeading: city.priceHeading, askPrice: city.askPrice,
    showDistrict: false, venues: venues.length ? [[city.where, venues.join(" ")]] : [],
    formIntro: city.form, rates: tbilisiPricing(locale), planName: ru.modes.tbilisi.title,
  };
}

function siteContent(mode: SiteMode, locale: Locale) {
  const messages = translations[locale];
  const { stockholm, modes, pages, ...common } = messages;
  const local = localOffer(mode, locale, messages);
  const title = local?.title ?? modes.onlineTitle;
  const intro = local?.bookingIntro ?? common.hero.intro;
  const questions = local
    ? [...local.venues, [local.language, common.inRussian], ...local.questions]
    : common.faq.items;
  const faqHeading = local?.faqHeading ?? modes.onlineQuestions;
  const booking = local?.book ?? modes.onlineApply;
  const pageMeta = mode === "stockholm" ? pages : {
    ...pages,
    stockholm: { title, description: intro + " " + common.inRussian },
    stoimost: {
      title: local?.priceHeading ?? modes.onlinePrices,
      description: local ? (local.rates.length ? local.priceHeading : local.askPrice) : common.online.intro,
    },
    voprosy: { title: faqHeading, description: title + ". " + common.inRussian },
    zapis: { title: booking, description: intro },
  };
  const online = local ? common.online : {
    ...common.online, full: { ...common.online.full, audience: modes.onlineAudience },
  };
  const meta = local ? {
    title: "KE Fitness — " + title + " · " + common.online.label,
    description: intro + " " + common.meta.description + " " + common.inRussian,
  } : common.meta;
  const message = mode === "stockholm" ? modes.stockholmMessage :
    mode === "tbilisi" ? modes.tbilisi.message : modes.onlineMessage;
  const query = "?text=" + encodeURIComponent(message);

  return {
    locale, mode, local,
    t: { ...common, meta, online, form: { ...common.form, localIntro: local?.formIntro ?? "" } },
    landing: { title, intro, questions, faqHeading, booking, action: local?.book ?? modes.onlineAction, pages: pageMeta },
    telegram: "https://t.me/efremovtrainer" + query,
    whatsapp: whatsappNumber ? "https://wa.me/" + whatsappNumber + query : null,
    planNames: {
      local: local?.planName ?? "",
      start: ru.online.start.name, full: ru.online.full.name, quarter: ru.online.quarter.name,
      workout: ru.programs.workout.name, nutrition: ru.programs.nutrition.name,
    },
  };
}

export const getLanguage = cache(async () => {
  const saved = (await cookies()).get(languageCookie)?.value;
  const locale = locales.find((code) => code === saved) ?? "ru";
  return siteContent(siteMode, locale);
});

export type LanguageData = Awaited<ReturnType<typeof getLanguage>>;
export type Plan = keyof LanguageData["planNames"];
