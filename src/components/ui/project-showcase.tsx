"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { ArrowUpRight } from "lucide-react"

export interface ShowcaseItem {
  id?: string
  title: string
  description: string
  meta?: string
  link?: string
  image: string
}

const DEFAULT_ITEMS: ShowcaseItem[] = [
  {
    title: "Medical HydraFacial & Glow Ritual",
    description: "Vortex exfoliation, pore extraction & antioxidant peptide infusion.",
    meta: "60 mins",
    link: "#treatments",
    image: "/images/clinic-ritual.jpg",
  },
  {
    title: "Melasma & Pigmentation Therapy",
    description: "Evidence-based pigment modulation tailored for melanin-rich skin.",
    meta: "45 mins",
    link: "#treatments",
    image: "/images/treatment-preview-skin.jpg",
  },
  {
    title: "Laser Hair Reduction",
    description: "Contact-cooled triple-wavelength precision for lasting smoothness.",
    meta: "20–75 mins",
    link: "#treatments",
    image: "/images/treatment-preview-laser.jpg",
  },
  {
    title: "PRP & GFC Hair Restoration",
    description: "Autologous growth factors reviving dormant scalp follicles.",
    meta: "60 mins",
    link: "#treatments",
    image: "/images/clinic-lounge.jpg",
  },
]

interface ProjectShowcaseProps {
  heading?: string
  items?: ShowcaseItem[]
  onSelectItem?: (item: ShowcaseItem, index: number) => void
  className?: string
}

export function ProjectShowcase({
  heading,
  items = DEFAULT_ITEMS,
  onSelectItem,
  className = "",
}: ProjectShowcaseProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)
  const targetPosRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    targetPosRef.current = mousePosition
  }, [mousePosition])

  useEffect(() => {
    if (!isVisible) return

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor
    }

    const animate = () => {
      setSmoothPosition((prev) => ({
        x: lerp(prev.x, targetPosRef.current.x, 0.16),
        y: lerp(prev.y, targetPosRef.current.y, 0.16),
      }))
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current)
        animationRef.current = null
      }
    }
  }, [isVisible])

  const handleMouseMove = (e: React.MouseEvent) => {
    const pos = { x: e.clientX, y: e.clientY }
    if (!isVisible) {
      setSmoothPosition(pos)
    }
    setMousePosition(pos)
  }

  const handleMouseEnter = (index: number, e: React.MouseEvent) => {
    const pos = { x: e.clientX, y: e.clientY }
    if (!isVisible) {
      setSmoothPosition(pos)
      setMousePosition(pos)
    }
    setHoveredIndex(index)
    setIsVisible(true)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
    setIsVisible(false)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full ${className}`}
    >
      {heading && (
        <h3 className="text-muted-foreground text-[10.5px] font-bold tracking-[0.26em] uppercase mb-6">
          {heading}
        </h3>
      )}

      {/* Cursor-following lerped floating preview window (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block"
        style={{
          transform: `translate3d(${Math.max(16, smoothPosition.x - 300)}px, ${Math.max(16, smoothPosition.y - 110)}px, 0)`,
        }}
      >
        <div
          className="relative h-[180px] w-[270px] overflow-hidden rounded-lg border border-[#b99963]/45 bg-secondary shadow-[0_18px_45px_rgba(70,53,41,0.22)]"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: `scale(${isVisible ? 1 : 0.85})`,
            transition:
              "opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {items.map((item, index) => (
            <img
              key={`${item.title}-${index}`}
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out"
              style={{
                opacity: hoveredIndex === index ? 1 : 0,
                transform: hoveredIndex === index ? "scale(1)" : "scale(1.1)",
                filter: hoveredIndex === index ? "none" : "blur(10px)",
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#5c4738]/20 to-transparent" />
        </div>
      </div>

      {/* Interactive hairline showcase list */}
      <div className="space-y-0">
        {items.map((item, index) => (
          <button
            key={`${item.title}-${index}`}
            type="button"
            onMouseEnter={(e) => handleMouseEnter(index, e)}
            onClick={() => onSelectItem?.(item, index)}
            className="group block w-full cursor-pointer text-left"
          >
            <div className="relative border-t border-border py-5 transition-all duration-300 ease-out">
              {/* Warm champagne highlight pill on hover */}
              <div
                className={`absolute inset-0 -mx-3 rounded-lg bg-secondary/55 px-3 transition-all duration-300 ease-out ${
                  hoveredIndex === index ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-2">
                    <span className="font-editorial text-[19px] font-normal tracking-tight text-foreground sm:text-[22px]">
                      <span className="relative">
                        {item.title}
                        <span
                          className={`absolute -bottom-0.5 left-0 h-px bg-[#5c4738] transition-all duration-300 ease-out ${
                            hoveredIndex === index ? "w-full" : "w-0"
                          }`}
                        />
                      </span>
                    </span>

                    <ArrowUpRight
                      className={`h-4 w-4 text-[#9e7b3b] transition-all duration-300 ease-out ${
                        hoveredIndex === index
                          ? "translate-x-0 translate-y-0 opacity-100"
                          : "-translate-x-2 translate-y-2 opacity-0"
                      }`}
                    />
                  </div>

                  <p
                    className={`mt-1 font-sans-ui text-[13.5px] leading-relaxed transition-all duration-300 ease-out ${
                      hoveredIndex === index
                        ? "text-foreground/80"
                        : "text-muted-foreground"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {item.meta && (
                  <span
                    className={`shrink-0 pt-1 font-sans-ui text-[11px] tracking-[0.12em] uppercase tabular-nums transition-colors duration-300 ${
                      hoveredIndex === index ? "text-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {item.meta}
                  </span>
                )}
              </div>
            </div>
          </button>
        ))}

        <div className="border-t border-border" />
      </div>
    </div>
  )
}
