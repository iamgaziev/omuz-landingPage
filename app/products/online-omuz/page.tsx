"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  BookOpen, 
  Play, 
  Code, 
  Award, 
  Users, 
  Zap, 
  Shield, 
  BarChart3,
  CheckCircle2,
  Star,
  Clock,
  MessageCircle
} from "lucide-react"

const features = [
  {
    icon: Play,
    title: "Видео-уроки HD",
    description: "Высококачественные видео-уроки с субтитрами и возможностью ускорения воспроизведения"
  },
  {
    icon: Code,
    title: "Интерактивная практика",
    description: "Встроенный редактор кода с автоматической проверкой заданий и мгновенной обратной связью"
  },
  {
    icon: Award,
    title: "Сертификация",
    description: "Автоматическая выдача сертификатов после завершения курсов с защитой от подделки"
  },
  {
    icon: Users,
    title: "Сообщество",
    description: "Общение с преподавателями и студентами, обмен опытом и совместные проекты"
  },
  {
    icon: Zap,
    title: "Геймификация",
    description: "Система достижений, рейтингов и наград для мотивации студентов"
  },
  {
    icon: Shield,
    title: "Защита контента",
    description: "DRM защита видео, водяные знаки и ограничение доступа для предотвращения пиратства"
  },
  {
    icon: BarChart3,
    title: "Аналитика прогресса",
    description: "Детальная статистика обучения: время, прогресс, оценки и рекомендации"
  },
  {
    icon: MessageCircle,
    title: "Поддержка 24/7",
    description: "Круглосуточная техническая поддержка и помощь в решении вопросов"
  },
]

const pricingPlans = [
  {
    name: "Базовый",
    price: "₽2,990",
    period: "месяц",
    features: [
      "До 10 курсов",
      "До 100 студентов",
      "Базовые шаблоны",
      "Email поддержка"
    ],
    popular: false
  },
  {
    name: "Профессиональный",
    price: "₽9,990",
    period: "месяц",
    features: [
      "Безлимитные курсы",
      "Безлимитные студенты",
      "Все шаблоны",
      "Приоритетная поддержка",
      "Аналитика и отчёты",
      "Интеграции"
    ],
    popular: true
  },
  {
    name: "Корпоративный",
    price: "По запросу",
    period: "",
    features: [
      "Всё из Профессионального",
      "Персональный менеджер",
      "Кастомная интеграция",
      "Обучение команды",
      "SLA гарантии"
    ],
    popular: false
  },
]

export default function OnlineOmuzPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-background">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
        </div>

        <div className="container relative mx-auto px-4 md:px-6">
          {/* Back Button */}
          <Link href="/#projects">
            <Button 
              variant="ghost" 
              className="mb-8 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад к продуктам
            </Button>
          </Link>

          <div className="max-w-4xl">
            <div className={`flex items-center gap-3 mb-6 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <div className="w-16 h-16 rounded-xl bg-primary/20 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <Badge className="bg-primary/20 text-primary border-primary/30">
                E-learning платформа
              </Badge>
            </div>

            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <span className="text-primary">Online-Omuz</span>
            </h1>

            <p className={`text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              Платформа для продажи онлайн-курсов программирования. Создавайте, продавайте и управляйте 
              образовательными курсами с интерактивными уроками, практическими заданиями и системой сертификации.
            </p>

            {/* Stats */}
            <div className={`grid grid-cols-3 gap-6 mb-8 transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <div>
                <div className="text-3xl font-bold text-primary font-mono">5K+</div>
                <div className="text-sm text-muted-foreground">Студентов</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary font-mono flex items-center gap-1">
                  4.9
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                </div>
                <div className="text-sm text-muted-foreground">Рейтинг</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary font-mono">100+</div>
                <div className="text-sm text-muted-foreground">Курсов</div>
              </div>
            </div>

            {/* CTA */}
            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] transition-all"
              >
                Начать бесплатно
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary/60"
              >
                Запросить демо
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block font-mono text-sm text-accent mb-4">
              {"{ Возможности }"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Всё что нужно для <span className="text-primary">успешного обучения</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Современные инструменты и функции для эффективного онлайн-образования
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className={`border-primary/20 bg-card hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)] transition-all duration-500 ${
                    mounted ? `opacity-100 translate-y-0 delay-${index * 100}` : "opacity-0 translate-y-8"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block font-mono text-sm text-accent mb-4">
              {"{ Тарифы }"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Выберите подходящий <span className="text-primary">тариф</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Гибкие тарифные планы для любого масштаба бизнеса
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-2 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,255,255,0.2)] ${
                  plan.popular 
                    ? "border-primary bg-gradient-to-br from-primary/10 to-primary/5" 
                    : "border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Популярный</Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">/{plan.period}</span>}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,255,0.3)]" 
                        : "variant-outline"
                    }`}
                  >
                    Выбрать план
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="border-primary/50 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Готовы начать продавать курсы?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Присоединяйтесь к тысячам успешных преподавателей уже сегодня
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                >
                  Начать бесплатно
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-primary/30 hover:bg-primary/10"
                >
                  Связаться с нами
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
