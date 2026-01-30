"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/use-toast"
import { Send } from "lucide-react"

type FormState = {
  name: string
  education: string
  phone: string
  telegram: string
}

export function LeadForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    education: "",
    phone: "",
    telegram: "",
  })
  const [isSending, setIsSending] = useState(false)

  const canSubmit = useMemo(() => {
    return formData.name.trim().length > 0 && formData.phone.trim().length > 0 && !isSending
  }, [formData.name, formData.phone, isSending])

  const sendMessage = async () => {
    setIsSending(true)
    try {
      const res = await fetch("/api/telegram", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Не удалось отправить заявку")
      }

      toast({
        title: "Заявка отправлена",
        description: "Мы скоро свяжемся с вами.",
      })
      setFormData({ name: "", education: "", phone: "", telegram: "" })
    } catch (e) {
      const message = e instanceof Error ? e.message : "Ошибка отправки"
      toast({
        title: "Ошибка",
        description: message,
        variant: "destructive",
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-accent/10 p-6 shadow-[0_0_40px_rgba(0,255,255,0.12)]">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
      <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-accent/20 blur-[80px]" />

      <div className="relative">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">Оставить заявку</h3>
            <p className="text-sm text-muted-foreground">
              Заполните форму — и мы напишем вам в Telegram
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            value={formData.name}
            onChange={(e) => setFormData((s) => ({ ...s, name: e.target.value }))}
            placeholder="Имя *"
            aria-label="Имя"
          />
          <Input
            value={formData.phone}
            onChange={(e) => setFormData((s) => ({ ...s, phone: e.target.value }))}
            placeholder="Телефон *"
            aria-label="Телефон"
          />
          <Input
            value={formData.telegram}
            onChange={(e) => setFormData((s) => ({ ...s, telegram: e.target.value }))}
            placeholder="Telegram @username"
            aria-label="Telegram"
          />
          <Input
            value={formData.education}
            onChange={(e) => setFormData((s) => ({ ...s, education: e.target.value }))}
            placeholder="Образование"
            aria-label="Образование"
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Нажимая «Отправить», вы соглашаетесь на обработку данных.
          </p>
          <Button
            onClick={sendMessage}
            disabled={!canSubmit}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(0,255,255,0.35)] hover:shadow-[0_0_30px_rgba(0,255,255,0.55)] transition-all"
          >
            {isSending ? "Отправляем..." : "Отправить"}
            <Send className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

