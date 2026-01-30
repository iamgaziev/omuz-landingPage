"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, BookOpen, Users, Award, Zap, TrendingUp, Clock, Star, Rocket } from "lucide-react"

const features = ["Онлайн-курсы", "CRM система", "Аналитика", "Поддержка 24/7"]

const benefitCards = [
  {
    icon: Rocket,
    title: "Быстрый старт",
    description: "Начните продавать курсы за 1 день",
    color: "from-primary/20 to-primary/5",
    borderColor: "border-primary/50",
    delay: "delay-200"
  },
  {
    icon: TrendingUp,
    title: "Рост дохода",
    description: "Увеличьте продажи на 300%",
    color: "from-accent/20 to-accent/5",
    borderColor: "border-accent/50",
    delay: "delay-300"
  },
  {
    icon: Star,
    title: "5 звезд",
    description: "98% довольных клиентов",
    color: "from-primary/20 to-accent/5",
    borderColor: "border-primary/30",
    delay: "delay-400"
  },
  {
    icon: Clock,
    title: "24/7 поддержка",
    description: "Всегда на связи",
    color: "from-accent/20 to-primary/5",
    borderColor: "border-accent/30",
    delay: "delay-500"
  },
]

export function Hero() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-background">
        {/* Grid pattern with colored lines */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        {/* Яркие градиентные орбы */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[150px] animate-pulse" style={{ filter: 'blur(150px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/30 rounded-full blur-[150px] animate-pulse" style={{ filter: 'blur(150px)', animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[200px]" style={{ filter: 'blur(200px)' }} />
      </div>

      <div className="container relative mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          {/* Левая колонка - Основной контент */}
          <div className="flex flex-col space-y-6 lg:space-y-8">
            {/* Features badges */}
            <div 
              className={`flex flex-wrap gap-2 transition-all duration-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="text-xs text-muted-foreground mr-2">Наши решения:</span>
              {features.map((feature) => (
                <Badge 
                  key={feature} 
                  variant="outline" 
                  className="border-primary/30 bg-secondary/50 text-foreground text-xs hover:border-primary/60 hover:bg-primary/10 transition-all"
                >
                  {feature}
                </Badge>
              ))}
            </div>

            {/* Main heading */}
            <h1 
              className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight transition-all duration-700 delay-100 text-left ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="block text-foreground drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">OMUZ</span>
              <span className="block text-primary font-mono drop-shadow-[0_0_30px_rgba(0,255,255,0.6)]">
                {"[ EDUCATION ]"}
              </span>
              <span className="block text-foreground">
                {"/ "}
                <span className="text-accent drop-shadow-[0_0_30px_rgba(100,255,0,0.6)]">PLATFORM</span>
                {" }"}
              </span>
            </h1>

            {/* Subtitle */}
            <p 
              className={`text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed transition-all duration-700 delay-200 text-left ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Полная экосистема для обучения программированию. 
              Продавайте курсы через Online-Omuz и управляйте учебным процессом с CRM-Omuz.
            </p>

            {/* Features info */}
            <div 
              className={`flex flex-wrap gap-4 md:gap-6 transition-all duration-700 delay-300 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                <BookOpen className="w-5 h-5 text-primary" />
                <span>100+ курсов</span>
              </div>
              <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                <Users className="w-5 h-5 text-primary" />
                <span>5000+ студентов</span>
              </div>
              <div className="flex items-center gap-2 text-sm md:text-base text-muted-foreground">
                <Award className="w-5 h-5 text-primary" />
                <span>98% довольных</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 group shadow-[0_0_30px_rgba(0,255,255,0.4)] hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] transition-all"
              >
                Смотреть курсы
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary/30 text-foreground hover:bg-primary/10 hover:border-primary/60 font-semibold text-base px-8 bg-transparent"
              >
                Попробовать CRM
              </Button>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-3 gap-4 pt-6 border-t border-border transition-all duration-700 delay-500 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              {[
                { value: "5K+", label: "Студентов" },
                { value: "100+", label: "Курсов" },
                { value: "50+", label: "Преподавателей" },
              ].map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="text-2xl md:text-3xl font-bold text-primary font-mono drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Правая колонка - Привлекательные карточки */}
          <div className="relative lg:pl-8">
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {benefitCards.map((card, index) => {
                const Icon = card.icon
                return (
                  <Card
                    key={index}
                    className={`
                      relative overflow-hidden border-2 bg-gradient-to-br ${card.color} ${card.borderColor}
                      hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] 
                      transition-all duration-500 cursor-pointer group
                      ${mounted ? `opacity-100 translate-y-0 transition-all duration-700 ${card.delay}` : "opacity-0 translate-y-8"}
                    `}
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:bg-primary/40 transition-all" />
                        <Icon className="relative w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]" />
                      </div>
                      <h3 className="font-bold text-lg text-foreground">{card.title}</h3>
                      <p className="text-sm text-muted-foreground">{card.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Центральная большая карточка с призывом к действию */}
            <Card
              className={`
                mt-6 border-2 border-primary/50 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10
                hover:shadow-[0_0_40px_rgba(0,255,255,0.4)] transition-all duration-500
                ${mounted ? "opacity-100 translate-y-0 transition-all duration-700 delay-600" : "opacity-0 translate-y-8"}
              `}
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <Zap className="w-6 h-6 text-accent animate-pulse" />
                  <h3 className="text-2xl font-bold text-foreground">Начните сегодня!</h3>
                </div>
                <p className="text-muted-foreground">
                  Присоединяйтесь к тысячам успешных преподавателей
                </p>
                <div className="flex items-center justify-center gap-4 pt-2">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary font-mono">98%</div>
                    <div className="text-xs text-muted-foreground">Довольных</div>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent font-mono">300%</div>
                    <div className="text-xs text-muted-foreground">Рост продаж</div>
                  </div>
                </div>
                <Button 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all mt-4"
                >
                  Получить доступ
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-muted-foreground">Узнать больше</span>
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2 shadow-[0_0_10px_rgba(0,255,255,0.3)]">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce shadow-[0_0_8px_rgba(0,255,255,0.6)]" />
        </div>
      </div>
    </section>
  )
}
