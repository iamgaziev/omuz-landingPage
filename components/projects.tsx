"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Layers, BarChart3 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const projects = [
  {
    id: 1,
    slug: "online-omuz",
    title: "Online-Omuz",
    description: "Платформа для продажи онлайн-курсов программирования. Интерактивные уроки, практические задания, система проверки кода и сертификация.",
    tags: ["E-learning", "Курсы", "Программирование"],
    icon: BookOpen,
    gradient: "from-primary/20 via-transparent to-transparent",
    stats: {
      users: "5K+",
      rating: "4.9",
    },
    features: ["100+ курсов", "Видео HD", "Практика"],
  },
  {
    id: 2,
    slug: "crm-omuz",
    title: "CRM-Omuz",
    description: "Система управления учебным центром. Учёт студентов, преподавателей, расписание, оплаты, отчётность и аналитика в одном месте.",
    tags: ["CRM", "Управление", "Аналитика"],
    icon: BarChart3,
    gradient: "from-accent/20 via-transparent to-transparent",
    stats: {
      users: "200+",
      rating: "4.8",
    },
    features: ["Учёт групп", "Финансы", "Отчёты"],
  },
]

export function Projects() {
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
    <section id="projects" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <div 
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="inline-block font-mono text-sm text-accent mb-4">
            {"{ Продукты }"}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Наши <span className="text-accent">решения</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Две платформы для полного цикла онлайн-образования
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/products/${project.slug}`}
              className={cn(
                "group relative bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_rgba(0,255,200,0.1)] cursor-pointer block",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Gradient background */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                project.gradient
              )} />

              <div className="relative p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <project.icon className="w-7 h-7 text-primary" />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Button>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-border bg-secondary/50 text-muted-foreground font-mono text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 pt-6 border-t border-border">
                  <div>
                    <div className="text-lg font-bold text-foreground">{project.stats.users}</div>
                    <div className="text-xs text-muted-foreground">Пользователей</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground flex items-center gap-1">
                      {project.stats.rating}
                      <span className="text-yellow-500">★</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Рейтинг</div>
                  </div>
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute bottom-0 right-0 w-24 h-24 overflow-hidden opacity-10">
                <Layers className="w-32 h-32 -mr-8 -mb-8 text-primary" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div 
          className={cn(
            "text-center mt-12 transition-all duration-700 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary font-semibold bg-transparent"
          >
            Связаться с нами
            <ArrowUpRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
