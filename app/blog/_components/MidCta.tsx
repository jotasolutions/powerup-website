import { QrCode } from "lucide-react"
import type { Post } from "@/lib/blog/posts"
import { cn } from "@/lib/utils"
import { GradientFrame } from "./AdvisorPromo"
import { AdvisorTrigger } from "./AdvisorDialog"
import { MaestroLink } from "./CtaLinks"
import { buttonAdvisor, eyebrow } from "./styles"

/**
 * The compact CTA in the middle of the article, right after the short answer and the key points.
 * It goes on `medium` and `strong` articles that have those blocks. Not on `llm-first` ones: they
 * are the pages the AI-citation experiment measures, and this card adds visible text to their
 * HTML (PLAN-CTA-CONVERSION.md, until the week-8 reading decides otherwise).
 */
export function MidCta({ post }: { post: Post }) {
  if (post.cta === "soft" || post.content_strategy === "llm-first") return null
  if (!post.respuesta_corta && !post.puntos_clave) return null

  if (post.destino_comercial === "maestro") {
    // Maestro's look (cream, black border, hard shadow), as in its end-of-article banner.
    return (
      <aside
        data-cta-slot="mitad"
        className="flex flex-col gap-3 rounded-lg border-[3px] border-black bg-[#fcf5c7] p-5 text-black shadow-[5px_5px_0_#000] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      >
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-[0.04em]">Maestro · Consultoría</p>
          <p className="font-heading text-lg font-medium leading-snug">¿Quieres que revisemos la rentabilidad de tu carta?</p>
        </div>
        <MaestroLink
          campaign={post.slug}
          content="mitad"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg border-[3px] border-black bg-[#adf7b6] px-5 text-sm font-semibold text-black shadow-[3px_3px_0_#000] transition-transform hover:-translate-y-px"
        >
          Conocer Maestro
        </MaestroLink>
      </aside>
    )
  }

  return (
    <aside data-cta-slot="mitad">
      <GradientFrame className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex flex-col gap-1">
          <p className={eyebrow}>Advisor · Análisis con IA</p>
          <p className="font-heading text-lg font-medium leading-snug text-slate-900">¿Qué nota tiene tu carta?</p>
          <p className="text-sm leading-normal text-slate-600">Sube tu carta y recibe una nota del 1 al 10 con acciones para vender más.</p>
        </div>
        <AdvisorTrigger location="blog-mitad" className={cn(buttonAdvisor, "h-11 shrink-0 px-5")}>
          <QrCode />
          Analizar mi carta
        </AdvisorTrigger>
      </GradientFrame>
    </aside>
  )
}
