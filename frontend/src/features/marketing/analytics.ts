export type CtaPlacement = "header" | "hero" | "footer_band"

export type CapabilityTab = "knowledge" | "actions" | "control" | "embed"

export type LandingEvent =
  | { event: "landing_view" }
  | { event: "cta_get_started"; placement: CtaPlacement }
  | { event: "cta_login" }
  | { event: "nav_anchor"; target: string }
  | { event: "hero_scene"; scene: "cancel" | "export" | "ask" }
  | { event: "capability_tab"; tab: CapabilityTab }

export function track(payload: LandingEvent) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent("aa-analytics", { detail: payload }))
}
