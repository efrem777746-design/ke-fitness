import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

const stringField = (value: unknown) => typeof value === "string" ? value.trim() : "";

export async function POST(request: Request) {
  const input: unknown = await request.json().catch(() => null);
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return NextResponse.json({ error: "Заполните обязательные поля формы." }, { status: 400 });
  }
  const fields = input as Record<string, unknown>;
  // Keep all existing webhook keys, including the empty alternative contact.
  const lead = {
    name: stringField(fields.name),
    email: stringField(fields.email),
    messenger: stringField(fields.messenger),
    goal: stringField(fields.goal),
    plan: stringField(fields.plan),
  };
  if (!lead.name || !lead.plan || (!lead.email && !lead.messenger)) {
    return NextResponse.json({ error: "Укажите имя и один способ связи." }, { status: 400 });
  }
  if (lead.email && !/^[^\s@]+@[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Проверьте адрес e-mail." }, { status: 400 });
  }

  // Keep the UI decoupled from delivery: configure any automation service here later.
  const webhookUrl = process.env.APPLICATION_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Приём заявок ещё не настроен." }, { status: 503 });
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Не удалось отправить заявку. Попробуйте ещё раз." }, { status: 502 });
  }

  return NextResponse.json({ ok: true, leadId: randomUUID() });
}
