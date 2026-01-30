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
  BarChart3, 
  Users, 
  Calendar, 
  DollarSign, 
  FileText, 
  TrendingUp,
  CheckCircle2,
  Star,
  Settings,
  Bell,
  Zap,
  Shield
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Управление студентами",
    description: "Полная база данных студентов с историей обучения, прогрессом и контактами"
  },
  {
    icon: Calendar,
    title: "Расписание занятий",
    description: "Автоматическое создание расписания, напоминания и управление группами"
  },
  {
    icon: DollarSign,
    title: "Финансовый учёт",
    description: "Отслеживание оплат, долгов, возвратов и автоматическая генерация счетов"
  },
  {
    icon: FileText,
    title: "Отчёты и аналитика",
    description: "Детальная аналитика по продажам, посещаемости и эффективности курсов"
  },
  {
    icon: Settings,
    title: "Автоматизация",
    description: "Автоматические уведомления, напоминания и обработка заявок"
  },
  {
    icon: Shield,
    title: "Безопасность данных",
    description: "Защита персональных данных студентов в соответствии с требованиями"
  },
  {
    icon: TrendingUp,
    title: "Прогнозирование",
    description: "Анализ трендов и прогнозирование продаж для планирования"
  },
  {
    icon: Zap,
    title: "Интеграции",
    description: "Интеграция с Online-Omuz, платежными системами и другими сервисами"
  },
]

const pricingPlans = [
  {
    name: "Стартовый",
    price: "₽4,990",
    period: "месяц",
    features: [
      "До 200 студентов",
      "Базовые отчёты",
      "Email поддержка",
      "Мобильное приложение"
    ],
    popular: false
  },
  {
    name: "Бизнес",
    price: "₽14,990",
    period: "месяц",
    features: [
      "Безлимитные студенты",
      "Расширенная аналитика",
      "Приоритетная поддержка",
      "API доступ",
      "Кастомные отчёты",
      "Интеграции"
    ],
    popular: true
  },
  {
    name: "Корпоративный",
    price: "По запросу",
    period: "",
    features: [
      "Всё из Бизнес",
      "Персональный менеджер",
      "Кастомная разработка",
      "Обучение команды",
      "SLA 99.9%",
      "Резервное копирование"
    ],
    popular: false
  },
]

export default function CRMOmuzPage() {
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
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px]" />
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
              <div className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center">
                <BarChart3 className="w-8 h-8 text-accent" />
              </div>
              <Badge className="bg-accent/20 text-accent border-accent/30">
                CRM система
              </Badge>
            </div>

            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <span className="text-accent">CRM-Omuz</span>
            </h1>

            <p className={`text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              Система управления учебным центром. Управляйте студентами, преподавателями, расписанием, 
              финансами и получайте детальную аналитику в одном месте. Полная интеграция с Online-Omuz.
            </p>

            {/* Stats */}
            <div className={`grid grid-cols-3 gap-6 mb-8 transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <div>
                <div className="text-3xl font-bold text-accent font-mono">200+</div>
                <div className="text-sm text-muted-foreground">Клиентов</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent font-mono flex items-center gap-1">
                  4.8
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                </div>
                <div className="text-sm text-muted-foreground">Рейтинг</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent font-mono">50K+</div>
                <div className="text-sm text-muted-foreground">Студентов</div>
              </div>
            </div>

            {/* CTA */}
            <div className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              <Button 
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-[0_0_30px_rgba(100,255,0,0.4)] hover:shadow-[0_0_40px_rgba(100,255,0,0.6)] transition-all"
              >
                Попробовать бесплатно
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-accent/30 text-foreground hover:bg-accent/10 hover:border-accent/60"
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
              Всё для управления <span className="text-accent">учебным центром</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Комплексное решение для автоматизации всех процессов учебного центра
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className={`border-accent/20 bg-card hover:border-accent/50 hover:shadow-[0_0_20px_rgba(100,255,0,0.1)] transition-all duration-500 ${
                    mounted ? `opacity-100 translate-y-0 delay-${index * 100}` : "opacity-0 translate-y-8"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-accent" />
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
              Выберите подходящий <span className="text-accent">тариф</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Гибкие тарифные планы для учебных центров любого размера
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-2 transition-all duration-500 hover:shadow-[0_0_30px_rgba(100,255,0,0.2)] ${
                  plan.popular 
                    ? "border-accent bg-gradient-to-br from-accent/10 to-accent/5" 
                    : "border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground">Популярный</Badge>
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
                        <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_0_20px_rgba(100,255,0,0.3)]" 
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
          <Card className="border-accent/50 bg-gradient-to-br from-accent/20 via-accent/10 to-primary/10 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Готовы автоматизировать управление?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Присоединяйтесь к сотням успешных учебных центров уже сегодня
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-[0_0_30px_rgba(100,255,0,0.4)]"
                >
                  Попробовать бесплатно
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-accent/30 hover:bg-accent/10"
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
