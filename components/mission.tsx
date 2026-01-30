"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, BarChart3, Shield } from "lucide-react"
import { cn } from "@/lib/utils"

const missionCards = [
  {
    icon: GraduationCap,
    title: "Качественное обучение",
    description: "Продуманные курсы от практикующих разработчиков. Реальные проекты и задачи из индустрии.",
  },
  {
    icon: BarChart3,
    title: "Полный контроль",
    description: "CRM-система для управления учениками, расписанием, оплатами и прогрессом обучения.",
  },
  {
    icon: Shield,
    title: "Надёжность",
    description: "Безопасная платформа с защитой данных. Техподдержка 24/7 для студентов и преподавателей.",
  },
]

export function Mission() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="mission" ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-secondary/30" />
      
      <div className="container relative mx-auto px-4 md:px-6">
        {/* Section header */}
        <div 
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="inline-block font-mono text-sm text-primary mb-4">
            {"// Наша миссия"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Делаем IT-образование{" "}
            <span className="text-primary">доступным</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Мы создаём экосистему, где каждый может научиться программированию. 
            Современные курсы и удобные инструменты для учебных центров.
          </p>
        </div>

        {/* Mission cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {missionCards.map((card, index) => (
            <div
              key={card.title}
              className={cn(
                "group relative bg-card border border-border rounded-xl p-6 md:p-8 transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,200,0.1)]",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <card.icon className="w-6 h-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-1 h-8 bg-border group-hover:bg-primary/50 transition-colors" />
                <div className="absolute top-0 right-0 w-8 h-1 bg-border group-hover:bg-primary/50 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
