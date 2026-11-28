export const stockholmTraining = "Персональные тренировки в Стокгольме";

export const stockholmLocations = "Провожу тренировки у вас дома, на улице или в зале. Для занятий в зале обычно выбираем Fitness24Seven в удобном для вас районе. Другой зал тоже подойдёт, если вы сможете организовать мне доступ.";

export const stockholmServices = [
  stockholmLocations,
  "Снижение веса и набор мышечной массы.",
  "Обучение правильной технике упражнений.",
  "Индивидуальный подход.",
  "Тренировки на русском языке.",
];

export const stockholmRates = [
  { id: "single", title: "Разовая тренировка", price: 350, term: "Одно занятие" },
  { id: "pack-8", title: "Пакет из 8 тренировок", price: 2600, term: "Срок действия: 1 месяц" },
  { id: "pack-12", title: "Пакет из 12 тренировок", price: 3600, term: "Срок действия: 1 месяц" },
] as const;

export type StockholmRateId = (typeof stockholmRates)[number]["id"];

export function formatStockholmPrice(price: number) {
  return new Intl.NumberFormat("ru-RU").format(price);
}
