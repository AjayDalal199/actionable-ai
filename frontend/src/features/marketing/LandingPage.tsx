import { Link } from "@tanstack/react-router"
import { ArrowRight, ChevronDown } from "lucide-react"
import {
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useState,
} from "react"

import { type CapabilityTab, track } from "@/features/marketing/analytics"
import {
  ActionsStepPanel,
  AnnotatedHitlCard,
  DocsPanel,
  EmbedSnippet,
  FilesStepPanel,
  ProductScene,
  TaskPanel,
} from "@/features/marketing/artifacts"
import { LandingFooter } from "@/features/marketing/LandingFooter"
import { LandingHeader } from "@/features/marketing/LandingHeader"
import { cn } from "@/shared/lib/utils"

const FACTS = [
  { fact: "Your own pages", label: "Answers come from the docs you upload." },
  { fact: "A yes, first", label: "Account changes wait for the customer." },
  { fact: "Isolated chat", label: "The widget will not restyle the app." },
  {
    fact: "This week",
    label: "Docs, a few actions, then it is in the product.",
  },
] as const

const MANIFESTO_CHIPS = [
  "cancel a plan",
  "export a file",
  "change a seat",
  "get an answer from your docs",
] as const

const CAPABILITIES: {
  id: CapabilityTab
  label: string
  title: string
  body: string
}[] = [
  {
    id: "knowledge",
    label: "Knowledge",
    title: "We read your pages. You keep the source of truth.",
    body: "Help articles, billing rules, the product guide. If those pages don’t cover the question, the assistant says so.",
  },
  {
    id: "actions",
    label: "Actions",
    title: "The reply can be the file, the plan, or the seat.",
    body: "Customers ask in the chat. They see what will happen. Then the product does it.",
  },
  {
    id: "control",
    label: "Control",
    title: "A change waits on the customer.",
    body: "Ending a plan, charging a card, or deleting an account shows what will happen in plain language. Confirm does it. Go back stops it.",
  },
  {
    id: "embed",
    label: "Embed",
    title: "One snippet. The chat stays in its own frame.",
    body: "Paste it in. It will not restyle the app.",
  },
]

const STEPS = [
  {
    n: "01",
    title: "Add the pages",
    body: "Help articles, billing rules, the product guide.",
    artifact: "files" as const,
  },
  {
    n: "02",
    title: "Name the changes",
    body: "Plans, files, seats. You choose which ones wait for a yes.",
    artifact: "actions" as const,
  },
  {
    n: "03",
    title: "Place the chat",
    body: "One snippet. The chat stays in its own frame, so it will not restyle the app.",
    artifact: "embed" as const,
  },
] as const

const DEEPER = [
  {
    title: "Control",
    line: "A change waits on a yes.",
    hash: "safety",
  },
  {
    title: "Setup",
    line: "Three steps. Then it is in the product.",
    hash: "how-it-works",
  },
  {
    title: "Questions",
    line: "What it will not do on its own.",
    hash: "faq",
  },
] as const

const FAQ_ITEMS: { q: string; a: ReactNode }[] = [
  {
    q: "Can it change an account on its own?",
    a: "No. Ending a plan, taking a payment, or deleting something waits. Confirm goes ahead. Go back stops it.",
  },
  {
    q: "What if our docs don’t cover the question?",
    a: "It says it doesn’t know. It will not fill the gap with a guess from the open web.",
  },
  {
    q: "Do we have to rewrite the help center?",
    a: "No. Start with the pages you already published.",
  },
  {
    q: "Do we need GitHub to try this?",
    a: "No. Upload documents and name the changes by hand. Repository sync is a later path, not the front door.",
  },
  {
    q: "Will it restyle our app?",
    a: "No. The chat draws inside its own frame, so your styles stay yours.",
  },
  {
    q: "How long does setup take?",
    a: "Upload a document, name one change, and paste the snippet. Most teams see it in their app the same day.",
  },
  {
    q: "Can we try it before we pay?",
    a: "Yes. Make an account and point it at your docs. No sales call.",
  },
  {
    q: "Where does the conversation go?",
    a: (
      <>
        Through our service, so it can read your docs and carry out the change.
        The details are in the{" "}
        <Link
          to="/privacy"
          className="text-[#c2410c] underline-offset-4 hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </>
    ),
  },
]

export function LandingPage() {
  useEffect(() => {
    track({ event: "landing_view" })
  }, [])

  return (
    <div className="marketing flex min-h-svh flex-col">
      <a href="#hero-heading" className="skip-link">
        Skip to content
      </a>
      <LandingHeader />
      <main>
        <Hero />
        <Manifesto />
        <Capabilities />
        <SeeIt />
        <HowItWorks />
        <GoDeeper />
        <Safety />
        <Faq />
        <ClosingCta />
      </main>
      <LandingFooter />
    </div>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col">
      <div className="relative flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <HeroArt />
        <div className="relative z-10 max-w-4xl">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(3rem,8vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.035em] text-balance"
          >
            An assistant that can finish the request.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#57534e]">
            It answers from the docs you upload. When the customer needs a
            change — a plan, a file, a seat — it makes that change only after
            they agree.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/signup"
              className="m-btn m-btn-primary"
              onClick={() =>
                track({ event: "cta_get_started", placement: "hero" })
              }
            >
              Start free
            </Link>
            <Link
              to="/"
              hash="see-it"
              className="m-btn m-btn-secondary"
              onClick={() => track({ event: "nav_anchor", target: "see-it" })}
            >
              See it work
            </Link>
          </div>
        </div>
      </div>
      <Proof />
    </section>
  )
}

function HeroArt() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute top-[-45%] left-1/2 size-[72rem] -translate-x-1/2 rounded-full border border-[#e7dfd6]" />
      <div className="absolute bottom-0 left-0 flex items-end">
        <span className="block h-24 w-20 bg-[#c2410c]" />
        <span className="block h-14 w-14 bg-[#ea580c]" />
        <span className="block h-[4.5rem] w-16 bg-[#9a3412]" />
      </div>
      <span className="absolute right-8 bottom-10 block size-14 rotate-45 bg-[#c2410c]" />
    </div>
  )
}

function Proof() {
  return (
    <ul className="relative z-10 grid border-t border-[#e7dfd6] sm:grid-cols-2 lg:grid-cols-4">
      {FACTS.map((item) => (
        <li
          key={item.fact}
          className="border-b border-[#e7dfd6] px-6 py-8 sm:odd:border-r lg:border-r lg:border-b-0 lg:[&:nth-child(4n)]:border-r-0"
        >
          <p className="font-medium">{item.fact}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#57534e]">
            {item.label}
          </p>
        </li>
      ))}
    </ul>
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return reduced
}

function Manifesto() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % MANIFESTO_CHIPS.length)
    }, 2400)
    return () => window.clearInterval(id)
  }, [reduced])

  return (
    <section className="border-t border-[#e7dfd6] px-6 py-24 text-center lg:py-32">
      <h2 className="font-display mx-auto max-w-3xl text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
        The customer should not leave the chat to
      </h2>
      <ul className="mt-10 flex flex-col items-center gap-2">
        {MANIFESTO_CHIPS.map((chip, chipIndex) => {
          const active = reduced || chipIndex === index
          return (
            <li
              key={chip}
              className={cn(
                "rounded-xl border px-5 py-3 text-lg transition-colors duration-150",
                active
                  ? "border-[#c2410c] bg-white text-[#1c1917]"
                  : "border-transparent text-[#a8a29e]",
              )}
            >
              {chip}
            </li>
          )
        })}
      </ul>
      <p className="sr-only" aria-live="polite">
        {MANIFESTO_CHIPS[index]}
      </p>
    </section>
  )
}

function Capabilities() {
  const [tab, setTab] = useState<CapabilityTab>("knowledge")
  const baseId = useId()
  const active = CAPABILITIES.find((item) => item.id === tab) ?? CAPABILITIES[0]

  const selectTab = (id: CapabilityTab) => {
    setTab(id)
    track({ event: "capability_tab", tab: id })
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (
      event.key !== "ArrowDown" &&
      event.key !== "ArrowUp" &&
      event.key !== "ArrowRight" &&
      event.key !== "ArrowLeft"
    ) {
      return
    }
    event.preventDefault()
    const current = CAPABILITIES.findIndex((item) => item.id === tab)
    const delta =
      event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1
    const next =
      CAPABILITIES[
        (current + delta + CAPABILITIES.length) % CAPABILITIES.length
      ]
    selectTab(next.id)
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus()
  }

  return (
    <section id="product" className="scroll-mt-16 border-t border-[#e7dfd6]">
      <div className="m-shell py-16 lg:py-24">
        <h2 className="font-display max-w-3xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          You decide how the assistant works in the product.
        </h2>
      </div>
      <div className="border-t border-[#e7dfd6] lg:grid lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="border-b border-[#e7dfd6] p-4 lg:border-r lg:border-b-0 lg:p-6">
          <div
            role="tablist"
            aria-label="Product capabilities"
            aria-orientation="vertical"
            className="flex flex-col overflow-hidden rounded-xl border border-[#e7dfd6] bg-white"
          >
            {CAPABILITIES.map((item) => {
              const selected = item.id === tab
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={cn(
                    "flex items-center justify-between gap-3 border-b border-[#e7dfd6] px-4 py-3.5 text-left text-sm font-medium last:border-b-0",
                    selected
                      ? "bg-white text-[#1c1917]"
                      : "text-[#57534e] hover:text-[#1c1917]",
                  )}
                  onClick={() => selectTab(item.id)}
                  onKeyDown={onTabKeyDown}
                >
                  {item.label}
                  {selected ? (
                    <ArrowRight className="size-4 text-[#c2410c]" />
                  ) : (
                    <span className="size-4" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="flex flex-col gap-8 p-6 sm:p-8 lg:p-12"
        >
          <div className="max-w-xl">
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance">
              {active.title}
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-[#57534e]">
              {active.body}
            </p>
          </div>
          {tab === "knowledge" ? <DocsPanel /> : null}
          {tab === "actions" ? <TaskPanel /> : null}
          {tab === "control" ? <AnnotatedHitlCard /> : null}
          {tab === "embed" ? (
            <div className="max-w-xl">
              <EmbedSnippet />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function SeeIt() {
  return (
    <section id="see-it" className="scroll-mt-16 border-t border-[#e7dfd6]">
      <div className="m-shell py-16 lg:py-24">
        <h2 className="font-display max-w-3xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          See it finish the request.
        </h2>
        <div className="mt-10 lg:mt-14">
          <ProductScene />
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-t border-[#e7dfd6]"
    >
      <div className="m-shell py-16 lg:py-24">
        <h2 className="font-display max-w-xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          Three steps. Then it is in the product.
        </h2>
      </div>
      <ol className="grid border-t border-[#e7dfd6] lg:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="flex min-w-0 flex-col gap-5 border-b border-[#e7dfd6] px-6 py-10 last:border-b-0 lg:border-r lg:border-b-0 lg:px-10 lg:py-14 lg:last:border-r-0"
          >
            <div>
              <span className="font-display text-2xl text-[#c2410c]">
                {step.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
                {step.body}
              </p>
            </div>
            {step.artifact === "files" ? <FilesStepPanel /> : null}
            {step.artifact === "actions" ? <ActionsStepPanel /> : null}
            {step.artifact === "embed" ? <EmbedSnippet /> : null}
          </li>
        ))}
      </ol>
    </section>
  )
}

function GoDeeper() {
  return (
    <section className="border-t border-[#e7dfd6]">
      <div className="m-shell py-16 lg:py-24">
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em]">
          Go deeper.
        </h2>
      </div>
      <ul className="grid border-t border-[#e7dfd6] lg:grid-cols-3">
        {DEEPER.map((card) => (
          <li
            key={card.hash}
            className="border-b border-[#e7dfd6] last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0"
          >
            <Link
              to="/"
              hash={card.hash}
              className="flex h-full flex-col gap-4 px-6 py-10 transition-colors duration-150 hover:bg-white lg:px-10 lg:py-14"
              onClick={() => track({ event: "nav_anchor", target: card.hash })}
            >
              <p className="text-sm font-medium text-[#c2410c]">{card.title}</p>
              <p className="font-display text-2xl leading-snug font-medium tracking-tight text-balance">
                {card.line}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
                Read
                <ArrowRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Safety() {
  return (
    <section
      id="safety"
      className="scroll-mt-16 border-t border-[#1c1917] bg-[#1c1917] text-[#f6f1ea]"
    >
      <div className="m-shell grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
        <div>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
            Nothing writes until they agree.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#d6cdc4]">
            Ending a plan, charging a card, or deleting an account shows what
            will happen in plain language. Confirm does it. Go back stops it.
            Your app still decides who is allowed.
          </p>
        </div>
        <AnnotatedHitlCard />
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" className="scroll-mt-16 border-t border-[#e7dfd6]">
      <div className="m-shell grid gap-10 py-16 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20 lg:py-24">
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          Questions before you start
        </h2>
        <div className="border-t border-[#e7dfd6]">
          {FAQ_ITEMS.map((item, index) => {
            const panelId = `${baseId}-panel-${index}`
            const isOpen = open === index
            return (
              <div key={item.q} className="border-b border-[#e7dfd6]">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {item.q}
                    <ChevronDown
                      className={`size-4 shrink-0 text-[#57534e] transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="pb-5 text-[15px] leading-relaxed text-[#57534e]"
                >
                  {item.a}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClosingCta() {
  return (
    <section className="bg-[#c2410c] text-white">
      <div className="m-shell py-20 lg:py-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
              Start with one document.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Name one change it is allowed to make. Then ask it something your
              customers already ask.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/signup"
              className="m-btn bg-white text-[#c2410c] hover:bg-[#f6f1ea]"
              onClick={() =>
                track({ event: "cta_get_started", placement: "footer_band" })
              }
            >
              Start free
            </Link>
            <Link
              to="/login"
              className="m-btn border border-white/35 text-white hover:bg-white/10"
              onClick={() => track({ event: "cta_login" })}
            >
              Log in
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
