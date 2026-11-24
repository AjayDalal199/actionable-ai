import { createFileRoute, redirect } from "@tanstack/react-router"

import { isLoggedIn } from "@/features/auth/session"
import { LandingPage } from "@/features/marketing/LandingPage"

export const Route = createFileRoute("/")({
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({ to: "/dashboard" })
    }
  },
  component: LandingPage,
  head: () => ({
    meta: [
      {
        title: "Actionable AI — An assistant that can finish the request.",
      },
      {
        name: "description",
        content:
          "Put an assistant in your product. It answers from your docs and makes the change — a plan, a file, a seat — only after the customer agrees.",
      },
      {
        property: "og:title",
        content: "Actionable AI — An assistant that can finish the request.",
      },
      {
        property: "og:description",
        content:
          "Put an assistant in your product. It answers from your docs and makes the change — a plan, a file, a seat — only after the customer agrees.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
})
