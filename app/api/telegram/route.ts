import { NextResponse } from "next/server"

type LeadPayload = {
  name: string
  education: string
  phone: string
  telegram: string
}

function escapeTelegram(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

export async function POST(req: Request) {
  // Используем переменные окружения или значения по умолчанию
  const token = process.env.TELEGRAM_BOT_TOKEN || "8585645559:AAHxpo27Uc9PB1qUOvv7gOcAorndwUWvOG8"
  const chatId = process.env.TELEGRAM_CHAT_ID || "-5103185158"

  let payload: LeadPayload
  try {
    payload = (await req.json()) as LeadPayload
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 })
  }

  const name = (payload.name ?? "").trim()
  const education = (payload.education ?? "").trim()
  const phone = (payload.phone ?? "").trim()
  const telegram = (payload.telegram ?? "").trim()

  if (!name || !phone) {
    return NextResponse.json({ ok: false, error: "Name and phone are required." }, { status: 400 })
  }

  const message = `
Новая заявка:
Имя: ${name}
Образование: ${education || "-"}
Телефон: ${phone}
Telegram: ${telegram || "-"}
  `.trim()

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    }),
  })

  if (!res.ok) {
    const errText = await res.text().catch(() => "")
    return NextResponse.json(
      { ok: false, error: "Telegram API error.", details: errText },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}

