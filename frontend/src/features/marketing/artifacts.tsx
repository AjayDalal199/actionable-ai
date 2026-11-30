import { Check, Copy, FileText } from "lucide-react"
import { useId, useState } from "react"

import { track } from "@/features/marketing/analytics"
import { useCopyToClipboard } from "@/shared/hooks/useCopyToClipboard"
import { cn } from "@/shared/lib/utils"

export type SceneId = "cancel" | "export" | "ask"

const SCENES: {
  id: SceneId
  label: string
  ariaLabel: string
  page: string
  title: string
  subtitle: string
}[] = [
  {
    id: "cancel",
    label: "Cancel a plan",
    ariaLabel:
      "A billing page. The customer asks to cancel their Pro plan, and the assistant asks them to confirm before anything changes.",
    page: "app.northwind.io/billing",
    title: "Pro plan",
    subtitle: "$49 per month · renews May 12",
  },
  {
    id: "export",
    label: "Export invoices",
    ariaLabel:
      "A billing page. The customer asks for every invoice from this quarter, and the assistant packs them into one file.",
    page: "app.northwind.io/billing",
    title: "Invoices",
    subtitle: "March · April · May",
  },
  {
    id: "ask",
    label: "Ask from docs",
    ariaLabel:
      "A billing page. The customer asks when their plan renews, and the assistant answers from the billing policy.",
    page: "app.northwind.io/billing",
    title: "Pro plan",
    subtitle: "$49 per month · renews May 12",
  },
]

export function ProductScene() {
  const [scene, setScene] = useState<SceneId>("cancel")
  const baseId = useId()
  const active = SCENES.find((item) => item.id === scene) ?? SCENES[0]

  return (
    <div className="relative w-full">
      <div
        role="tablist"
        aria-label="Product scenes"
        className="mb-4 flex flex-wrap gap-2"
      >
        {SCENES.map((item) => {
          const selected = item.id === scene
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
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
                selected
                  ? "border-[#c2410c] bg-[#c2410c] text-white"
                  : "border-[#e7dfd6] bg-white text-[#57534e] hover:border-[#d6cdc4] hover:text-[#1c1917]",
              )}
              onClick={() => {
                setScene(item.id)
                track({ event: "hero_scene", scene: item.id })
              }}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
                  return
                }
                event.preventDefault()
                const index = SCENES.findIndex((s) => s.id === scene)
                const next =
                  event.key === "ArrowRight"
                    ? SCENES[(index + 1) % SCENES.length]
                    : SCENES[(index - 1 + SCENES.length) % SCENES.length]
                setScene(next.id)
                track({ event: "hero_scene", scene: next.id })
                document.getElementById(`${baseId}-tab-${next.id}`)?.focus()
              }}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        className="overflow-hidden rounded-2xl border border-[#e7dfd6] bg-white"
      >
        <div className="flex items-center gap-2 border-b border-[#efe8e0] bg-[#fbf8f4] px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#e4d5c8]" />
          <span className="size-2.5 rounded-full bg-[#e4d5c8]" />
          <span className="size-2.5 rounded-full bg-[#e4d5c8]" />
          <span className="ml-2 truncate rounded-full bg-white px-3 py-1 text-xs text-[#57534e]">
            {active.page}
          </span>
        </div>
        <div role="img" aria-label={active.ariaLabel} className="relative">
          <div className="px-6 py-7 sm:px-8 sm:py-8 lg:min-h-[540px] lg:pr-[380px]">
            <p className="text-sm text-[#57534e]">Billing</p>
            <p className="font-display mt-3 text-4xl tracking-tight">
              {active.title}
            </p>
            <p className="mt-2 text-sm text-[#57534e]">{active.subtitle}</p>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-3xl">
              <div className="rounded-2xl bg-[#f6f1ea] px-4 py-3">
                <dt className="text-xs text-[#57534e]">Payment</dt>
                <dd className="mt-1 text-sm font-medium">Visa ending 4242</dd>
              </div>
              <div className="rounded-2xl bg-[#f6f1ea] px-4 py-3">
                <dt className="text-xs text-[#57534e]">Seats</dt>
                <dd className="mt-1 text-sm font-medium">8 people</dd>
              </div>
            </dl>
            <ul className="mt-6 divide-y divide-[#efe8e0] text-sm lg:max-w-3xl">
              <li className="flex items-center justify-between py-3">
                <span>March invoice</span>
                <span className="text-[#57534e]">Paid</span>
              </li>
              <li className="flex items-center justify-between py-3">
                <span>April invoice</span>
                <span className="text-[#57534e]">Paid</span>
              </li>
              <li className="flex items-center justify-between py-3">
                <span>May invoice</span>
                <span className="text-[#57534e]">Scheduled</span>
              </li>
            </ul>
          </div>
          <div className="border-t border-[#efe8e0] bg-[#fbf8f4] p-4 lg:absolute lg:right-5 lg:bottom-5 lg:w-[320px] lg:rounded-2xl lg:border lg:bg-white lg:p-0">
            <WidgetMock scene={scene} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function WidgetMock({
  className,
  scene = "cancel",
}: {
  className?: string
  scene?: SceneId
}) {
  return (
    <div className={cn("flex flex-col", className)}>
      <div className="flex items-center gap-2 border-b border-[#efe8e0] px-4 py-3">
        <span className="size-1.5 rounded-full bg-[#0f766e]" />
        <span className="text-sm font-medium">Assistant</span>
      </div>
      <div className="flex flex-col gap-3 p-4">
        {scene === "cancel" ? (
          <>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm leading-relaxed text-white">
              Cancel my Pro plan.
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm leading-relaxed">
              I can cancel your Pro plan. You’ll keep access until May 12.
            </p>
            <HitlCard />
          </>
        ) : null}
        {scene === "export" ? (
          <>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm leading-relaxed text-white">
              Send every invoice from this quarter.
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm leading-relaxed">
              I can pack April, May, and June into one file.
            </p>
            <DoneLine>Q2-invoices.zip is ready</DoneLine>
          </>
        ) : null}
        {scene === "ask" ? (
          <>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm leading-relaxed text-white">
              When does my plan renew?
            </p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm leading-relaxed">
              Your Pro plan renews on May 12. From your billing policy.
            </p>
            <p className="w-fit max-w-[85%] rounded-xl bg-[#fbf8f4] px-3 py-2 text-xs leading-relaxed text-[#57534e] ring-1 ring-[#e7dfd6]">
              Billing policy · “Plans renew on the anniversary of signup unless
              cancelled.”
            </p>
          </>
        ) : null}
      </div>
    </div>
  )
}

export function HitlCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#f0d2c4] bg-white p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium">Cancel your Pro plan</p>
        <span className="shrink-0 rounded-full bg-[#fde8e4] px-2 py-0.5 text-[11px] font-medium text-[#9f2d22]">
          Cannot be undone
        </span>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
        Your Pro plan will end. You keep access until this billing period
        closes.
      </p>
      <div className="mt-4 flex gap-2">
        <span className="inline-flex h-9 flex-1 items-center justify-center rounded-xl border border-[#e7dfd6] text-sm font-medium">
          Go back
        </span>
        <span className="inline-flex h-9 flex-1 items-center justify-center rounded-xl bg-[#c2410c] text-sm font-medium text-white">
          Confirm
        </span>
      </div>
    </div>
  )
}

export function AnnotatedHitlCard() {
  return (
    <div className="rounded-2xl border border-[#e7dfd6] bg-white p-5 sm:p-6 text-[#1c1917]">
      <HitlCard />
      <dl className="mt-5 grid gap-3 border-t border-[#efe8e0] pt-5 text-sm">
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 font-medium text-[#c2410c]">Action</dt>
          <dd className="text-[#57534e]">
            What will happen, in the customer’s words.
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 font-medium text-[#c2410c]">
            Consequence
          </dt>
          <dd className="text-[#57534e]">
            Enough to decide. No endpoints or tool names.
          </dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-24 shrink-0 font-medium text-[#c2410c]">Controls</dt>
          <dd className="text-[#57534e]">
            Go back aborts. Confirm does it. No confirm → nothing runs.
          </dd>
        </div>
      </dl>
    </div>
  )
}

export function DoneLine({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-sm font-medium text-[#0f766e]">
      <Check className="size-4 shrink-0" />
      {children}
    </p>
  )
}

const DOCS = [
  {
    name: "Billing policy",
    active: true,
    passage:
      "Plans renew on the anniversary of signup unless cancelled before the renewal date.",
  },
  { name: "Product guide", active: false },
  { name: "Plan changes", active: false },
] as const

export function DocsPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e7dfd6] bg-white">
      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <ul className="flex flex-col gap-1 border-b border-[#efe8e0] p-4 lg:border-r lg:border-b-0">
          {DOCS.map((doc) => (
            <li
              key={doc.name}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                doc.active ? "bg-[#f6f1ea]" : "text-[#57534e]",
              )}
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-white ring-1 ring-[#e7dfd6]">
                <FileText className="size-4 text-[#57534e]" />
              </span>
              <span className="font-medium text-[#1c1917]">{doc.name}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <p className="ml-auto w-fit max-w-[16rem] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm text-white">
            When does my plan renew?
          </p>
          <p className="w-fit max-w-[18rem] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm leading-relaxed">
            Your Pro plan renews on May 12.
          </p>
          <div className="rounded-xl bg-[#fbf8f4] px-3 py-3 text-sm leading-relaxed ring-1 ring-[#e7dfd6]">
            <p className="text-xs font-medium text-[#c2410c]">
              From Billing policy
            </p>
            <p className="mt-1.5 text-[#57534e]">“{DOCS[0].passage}”</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TaskPanel() {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-[#e7dfd6]">
      <div className="flex flex-col gap-3">
        <p className="ml-auto w-fit max-w-[16rem] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm text-white">
          Send every invoice from this quarter.
        </p>
        <p className="w-fit max-w-[18rem] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm leading-relaxed">
          I can pack April, May, and June into one file.
        </p>
        <DoneLine>Q2-invoices.zip is ready</DoneLine>
      </div>
    </div>
  )
}

const FILE_CHIPS = [
  "Billing policy.pdf",
  "Product guide.md",
  "Help article",
] as const

export function FilesStepPanel() {
  return (
    <div className="rounded-2xl border border-[#e7dfd6] bg-white p-4">
      <ul className="flex flex-wrap gap-2">
        {FILE_CHIPS.map((name) => (
          <li
            key={name}
            className="inline-flex items-center gap-2 rounded-full bg-[#f6f1ea] px-3 py-1.5 text-sm font-medium"
          >
            <FileText className="size-3.5 text-[#57534e]" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

const NAMED_CHANGES = [
  { name: "Cancel a plan", note: "Asks first" },
  { name: "Export invoices", note: "Asks first" },
  { name: "Change seats", note: "Asks first" },
] as const

export function ActionsStepPanel() {
  return (
    <div className="rounded-2xl border border-[#e7dfd6] bg-white p-4">
      <ul className="flex flex-col gap-3">
        {NAMED_CHANGES.map((action) => (
          <li
            key={action.name}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="font-medium">{action.name}</span>
            <span className="shrink-0 rounded-full bg-[#f6f1ea] px-2 py-0.5 text-xs text-[#57534e]">
              {action.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const EMBED_SNIPPET = `<script src="https://cdn.actionable.ai/widget.js"></script>
<script>
  A2I.init({
    workspace: "ws_123",
    token: "<end-user JWT from your backend>"
  })
</script>`

export function EmbedSnippet() {
  const [copiedText, copy] = useCopyToClipboard()
  const copied = copiedText === EMBED_SNIPPET

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e7dfd6] bg-[#1c1917]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <p className="text-xs text-[#d6cdc4]">Place the chat</p>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-[#f6f1ea] transition-colors hover:bg-white/10"
          onClick={() => {
            void copy(EMBED_SNIPPET)
          }}
        >
          {copied ? (
            <>
              <Check className="size-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#f6f1ea]">
        {EMBED_SNIPPET}
      </pre>
    </div>
  )
}

const ACTIONS = [
  { name: "Cancel a plan", note: "Asks first" },
  { name: "Export invoices", note: "Asks first" },
  { name: "Answer a question", note: "From your docs" },
] as const

export function ActionsPanel() {
  return (
    <div className="rounded-2xl border border-[#e7dfd6] bg-white p-4">
      <ul className="flex flex-col gap-3">
        {ACTIONS.map((action) => (
          <li
            key={action.name}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="font-medium">{action.name}</span>
            <span className="shrink-0 rounded-full bg-[#f6f1ea] px-2 py-0.5 text-xs text-[#57534e]">
              {action.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function EmbedPanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e7dfd6] bg-white">
      <div className="border-b border-[#efe8e0] bg-[#fbf8f4] px-4 py-2 text-xs text-[#57534e]">
        Your app
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div className="ml-auto w-fit max-w-[220px] rounded-2xl rounded-br-md bg-[#c2410c] px-3 py-2 text-sm text-white">
          Cancel my Pro plan.
        </div>
        <div className="w-fit max-w-[220px] rounded-2xl rounded-bl-md bg-[#f6f1ea] px-3 py-2 text-sm">
          I can do that. You’ll keep access until May 12.
        </div>
      </div>
    </div>
  )
}
