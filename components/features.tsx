"use client"

import { useEffect, useRef, useState } from "react"
import { BookOpen, Users, BarChart3, Play, MessageCircle, Shield, Zap, Clock, Award } from "lucide-react"
import { cn } from "@/lib/utils"

const platformCards = [
  {
    name: "Online-Omuz",
    description: "Платформа для продажи курсов",
    color: "from-primary/20 to-primary/5",
    borderColor: "border-primary/50",
    icon: BookOpen,
  },
  {
    name: "CRM-Omuz",
    description: "Управление учебным центром",
    color: "from-accent/20 to-accent/5",
    borderColor: "border-accent/50",
    icon: BarChart3,
  },
  {
    name: "Экосистема",
    description: "Полная интеграция решений",
    color: "from-violet-500/20 to-violet-500/5",
    borderColor: "border-violet-500/50",
    icon: Zap,
  },
]

const features = [
  {
    icon: Play,
    title: "Видео-уроки",
    description: "HD качество, субтитры",
  },
  {
    icon: MessageCircle,
    title: "Чат поддержки",
    description: "Ответы за 15 минут",
  },
  {
    icon: Users,
    title: "Группы",
    description: "Управление классами",
  },
  {
    icon: Clock,
    title: "Расписание",
    description: "Автоматизация занятий",
  },
  {
    icon: Shield,
    title: "Безопасность",
    description: "Защита контента",
  },
  {
    icon: Award,
    title: "Сертификаты",
    description: "Автовыдача дипломов",
  },
]

export function Features() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Platforms section */}
        <div className="mb-20 md:mb-28">
          <div 
            className={cn(
              "text-center max-w-3xl mx-auto mb-12 transition-all duration-700",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <span className="inline-block font-mono text-sm text-accent mb-4">
              {"{ Платформы }"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Два продукта, одна <span className="text-accent">цель</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Комплексное решение для онлайн-образования и управления учебным центром
            </p>
          </div>

          {/* Platform cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {platformCards.map((platform, index) => (
              <div
                key={platform.name}
                className={cn(
                  "relative group rounded-2xl border p-6 md:p-8 text-center transition-all duration-500 hover:scale-105",
                  platform.borderColor,
                  `bg-gradient-to-b ${platform.color}`,
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {/* Icon */}
                <platform.icon className="w-10 h-10 mx-auto mb-4 text-foreground/80" />
                
                {/* Name */}
                <div className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {platform.name}
                </div>
                
                {/* Description */}
                <div className="text-sm text-muted-foreground">
                  {platform.description}
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-primary/10 to-transparent" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features grid */}
        <div>
          <div 
            className={cn(
              "text-center max-w-3xl mx-auto mb-12 transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <span className="inline-block font-mono text-sm text-primary mb-4">
              {"// Возможности"}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Всё для <span className="text-primary">успеха</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={cn(
                  "group bg-card border border-border rounded-xl p-5 md:p-6 hover:border-primary/30 transition-all duration-300",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${300 + index * 50}ms` }}
              >
                <feature.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
