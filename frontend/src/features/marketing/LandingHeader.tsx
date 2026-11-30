import { Link } from "@tanstack/react-router"
import { Menu, X } from "lucide-react"
import { useId, useRef } from "react"

import { track } from "@/features/marketing/analytics"

const NAV = [
  { label: "Product", hash: "product" },
  { label: "How it works", hash: "how-it-works" },
  { label: "Safety", hash: "safety" },
  { label: "FAQ", hash: "faq" },
] as const

export function LandingHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  const openNav = () => dialogRef.current?.showModal()
  const closeNav = () => dialogRef.current?.close()

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dfd6] bg-[#f6f1ea]">
      <div className="flex h-16 items-stretch">
        <Link
          to="/"
          className="font-display flex items-center border-r border-[#e7dfd6] px-5 text-[1.35rem] tracking-tight"
        >
          Actionable AI
        </Link>
        <nav className="hidden items-stretch lg:flex" aria-label="Page">
          {NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="flex items-center border-r border-[#e7dfd6] px-5 text-sm font-medium text-[#57534e] transition-colors duration-150 hover:text-[#1c1917]"
              onClick={() => track({ event: "nav_anchor", target: item.hash })}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-stretch">
          <Link
            to="/login"
            className="hidden items-center px-5 text-sm font-medium text-[#57534e] transition-colors hover:text-[#1c1917] lg:flex"
            onClick={() => track({ event: "cta_login" })}
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="hidden items-center bg-[#c2410c] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white lg:flex"
            onClick={() =>
              track({ event: "cta_get_started", placement: "header" })
            }
          >
            Start free
          </Link>
          <button
            type="button"
            className="inline-flex size-16 items-center justify-center border-l border-[#e7dfd6] lg:hidden"
            aria-label="Open menu"
            onClick={openNav}
          >
            <Menu className="size-4" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="mobile-nav"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeNav()
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeNav()
        }}
        onClose={closeNav}
      >
        <div className="flex h-full flex-col bg-[#f6f1ea] text-[#1c1917]">
          <div className="flex h-16 items-center justify-between border-b border-[#e7dfd6] px-5">
            <p id={titleId} className="text-sm font-medium">
              Menu
            </p>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center"
              aria-label="Close menu"
              onClick={closeNav}
            >
              <X className="size-4" />
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 px-5 py-6">
            {NAV.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                className="rounded-xl px-3 py-3 text-base font-medium hover:bg-white"
                onClick={() => {
                  track({ event: "nav_anchor", target: item.hash })
                  closeNav()
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-2">
              <Link
                to="/login"
                className="m-btn m-btn-secondary"
                onClick={() => {
                  track({ event: "cta_login" })
                  closeNav()
                }}
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="m-btn m-btn-primary"
                onClick={() => {
                  track({ event: "cta_get_started", placement: "header" })
                  closeNav()
                }}
              >
                Start free
              </Link>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  )
}
