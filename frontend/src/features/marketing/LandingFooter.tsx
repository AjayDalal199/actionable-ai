import { Link } from "@tanstack/react-router"

import { track } from "@/features/marketing/analytics"

type SiteLink = {
  label: string
  to?: "/" | "/signup" | "/login" | "/terms" | "/privacy"
  hash?: string
  href?: string
}

const SITEMAP: { title: string; links: SiteLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Product", to: "/", hash: "product" },
      { label: "See it work", to: "/", hash: "see-it" },
      { label: "How it works", to: "/", hash: "how-it-works" },
      { label: "Safety", to: "/", hash: "safety" },
      { label: "FAQ", to: "/", hash: "faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Start free", to: "/signup" },
      { label: "Log in", to: "/login" },
      { label: "Contact", href: "mailto:hello@actionable.ai" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
    ],
  },
]

export function LandingFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#1c1917] text-[#f6f1ea]">
      <div className="m-shell flex flex-col gap-14 py-16 lg:flex-row lg:items-start lg:justify-between lg:py-20">
        <div className="max-w-sm shrink-0">
          <p className="font-display text-3xl tracking-tight">Actionable AI</p>
          <p className="mt-4 text-sm leading-relaxed text-[#d6cdc4]">
            An assistant in your product. It answers from your docs and waits
            for a yes before it changes an account.
          </p>
          <a
            href="mailto:hello@actionable.ai"
            className="mt-6 inline-block text-sm font-medium text-white underline-offset-4 hover:underline"
          >
            hello@actionable.ai
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-24">
          {SITEMAP.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-sm font-semibold text-white">{column.title}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="m-shell flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#d6cdc4]">© {year} Actionable AI</p>
          <p className="text-sm text-[#d6cdc4]">For SaaS products</p>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ item }: { item: SiteLink }) {
  const className =
    "text-sm text-[#d6cdc4] transition-colors duration-150 hover:text-white"

  if (item.href) {
    return (
      <a href={item.href} className={className}>
        {item.label}
      </a>
    )
  }

  return (
    <Link
      to={item.to ?? "/"}
      hash={item.hash}
      className={className}
      onClick={() => {
        if (item.hash) track({ event: "nav_anchor", target: item.hash })
        if (item.to === "/signup") {
          track({ event: "cta_get_started", placement: "footer_band" })
        }
        if (item.to === "/login") track({ event: "cta_login" })
      }}
    >
      {item.label}
    </Link>
  )
}
