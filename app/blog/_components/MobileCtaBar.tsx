"use client"

import Image from "next/image"
import { QrCode, X } from "lucide-react"
import { useEffect, useState, useSyncExternalStore } from "react"
import { useCookieConsent } from "@/components/cookie-consent"
import { whatsappUrlFor } from "@/components/landing/WhatsAppBubble"
import { ANALYTICS_EVENTS, trackAttrs } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { AdvisorTrigger, useAdvisorOpen } from "./AdvisorDialog"
import { buttonAdvisor } from "./styles"

// Closing the bar keeps it closed for the rest of the visit (this tab).
const DISMISS_KEY = "pu_blog_barra_cerrada"
// Desktop (lg and up) has the sticky Advisor card in the sidebar, so the bar is phones and tablets only.
const DESKTOP_QUERY = "(min-width: 1024px)"
// The bar steps aside while one of the article's own CTAs is on screen.
const CTA_SELECTOR = '[data-cta-slot="mitad"], [data-cta-slot="final"], [data-cta-slot="enlace-final"]'
// It shows from this share of the article on, never on arrival.
const START_AT = 0.25

// Closing is remembered in sessionStorage; listeners re-read it when this tab closes the bar.
const dismissListeners = new Set<() => void>()
let dismissedInMemory = false

function readDismissed(): boolean {
  if (dismissedInMemory) return true
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "1"
  } catch {
    return false
  }
}

function subscribeDismissed(listener: () => void) {
  dismissListeners.add(listener)
  return () => dismissListeners.delete(listener)
}

function dismissBar() {
  dismissedInMemory = true
  try {
    window.sessionStorage.setItem(DISMISS_KEY, "1")
  } catch {
    // Without storage it is still closed until the next page load.
  }
  dismissListeners.forEach((listener) => listener())
}

function subscribeDesktop(listener: () => void) {
  const media = window.matchMedia(DESKTOP_QUERY)
  media.addEventListener("change", listener)
  return () => media.removeEventListener("change", listener)
}

// On the server (and in the first render) the bar counts as closed and desktop: it is never in the HTML.
const isServer = () => true

/**
 * Fixed bar at the bottom of an article on mobile: "Analizar mi carta" (opens the Advisor) and a
 * square WhatsApp button. It is drawn only in the browser after scrolling, so it adds no text to
 * the HTML that search engines and AI read. While it is on screen it marks <html data-blog-bar>,
 * which hides the floating WhatsApp pill (WhatsAppBubble); closing it brings the pill back.
 * PLAN-CTA-CONVERSION.md explains the rules.
 */
export function MobileCtaBar() {
  const dismissed = useSyncExternalStore(subscribeDismissed, readDismissed, isServer)
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP_QUERY).matches, isServer)
  const [pastStart, setPastStart] = useState(false)
  const [ctaOnScreen, setCtaOnScreen] = useState(false)
  const advisorOpen = useAdvisorOpen()
  const { isBannerVisible } = useCookieConsent()

  // One measurement on scroll and resize decides both rules: how far into the article the reader
  // is, and whether one of the article's own CTAs is on screen.
  useEffect(() => {
    const article = document.querySelector("article")
    if (!article) return
    const ctas = Array.from(document.querySelectorAll(CTA_SELECTOR))
    let frame = 0
    const measure = () => {
      frame = 0
      const viewport = window.innerHeight
      const rect = article.getBoundingClientRect()
      setPastStart((viewport - rect.top) / rect.height >= START_AT)
      setCtaOnScreen(
        ctas.some((cta) => {
          const box = cta.getBoundingClientRect()
          return box.bottom > 0 && box.top < viewport
        }),
      )
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const shown = !dismissed && !isDesktop && pastStart && !ctaOnScreen && !advisorOpen && !isBannerVisible

  useEffect(() => {
    const root = document.documentElement
    if (shown) root.setAttribute("data-blog-bar", "")
    else root.removeAttribute("data-blog-bar")
    return () => root.removeAttribute("data-blog-bar")
  }, [shown])

  if (dismissed || isDesktop) return null

  const whatsappHref = whatsappUrlFor("/blog")

  return (
    <div
      data-cta-slot="barra"
      aria-hidden={!shown || undefined}
      inert={!shown || undefined}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur transition-[opacity,transform] duration-300 motion-reduce:transition-none lg:hidden",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-[680px] items-center gap-2">
        <AdvisorTrigger location="blog-barra" className={cn(buttonAdvisor, "h-11 flex-1 px-4")}>
          <QrCode />
          Analizar mi carta
        </AdvisorTrigger>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a Fede por WhatsApp"
          className="flex size-11 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          {...trackAttrs(ANALYTICS_EVENTS.OUTBOUND_CLICK, { label: "whatsapp", location: "blog-barra", linkUrl: whatsappHref })}
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-b from-green-400 to-green-600">
            <Image src="/icons/whatsapp-icon.svg" alt="" width={14} height={14} />
          </span>
        </a>
        <button
          type="button"
          onClick={dismissBar}
          aria-label="Cerrar"
          className="flex size-9 shrink-0 items-center justify-center rounded-md text-slate-400 hover:text-slate-700"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  )
}
