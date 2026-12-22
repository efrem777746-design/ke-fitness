"use client";

import { useEffect } from "react";
import { useLanguage } from "./Language";

// Fragments never reach the server. Keep the original URL query, including click IDs.
export default function LegacyAnchors() {
  const { local } = useLanguage();
  const city = local?.id;
  useEffect(() => {
    function resolve() {
      const hash = window.location.hash;
      if (!hash || document.getElementById(hash.slice(1))) return;
      const match = /^#(?:stockholm|tbilisi)(-prices)?$/.exec(hash);
      if (!match && hash !== "#programs") return;
      const target = document.getElementById(city && match ? city + (match[1] ?? "") : "plans");
      if (!target) return;
      window.history.replaceState(window.history.state, "", "#" + target.id);
      target.scrollIntoView();
    }
    resolve();
    window.addEventListener("hashchange", resolve);
    return () => window.removeEventListener("hashchange", resolve);
  }, [city]);
  return null;
}
