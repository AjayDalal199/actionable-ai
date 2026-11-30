import { expect, test } from "@playwright/test"

test.use({ storageState: { cookies: [], origins: [] } })

test("landing page shows the product promise", async ({ page }) => {
  await page.goto("/")

  await expect(page).toHaveTitle(/Actionable AI/)
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "An assistant that can finish the request.",
    }),
  ).toBeVisible()
  await expect(
    page.getByRole("link", { name: "Start free" }).first(),
  ).toBeVisible()
})

test("hero CTA goes to signup", async ({ page }) => {
  await page.goto("/")

  await page
    .getByRole("main")
    .getByRole("link", { name: "Start free" })
    .first()
    .click()
  await page.waitForURL("/signup")
})

test("header log in goes to login", async ({ page }) => {
  await page.goto("/")

  await page.getByRole("navigation", { name: "Page" }).waitFor()
  await page.getByRole("link", { name: "Log in" }).first().click()
  await page.waitForURL("/login")
})

test("landing page sells the task, not the install", async ({ page }) => {
  await page.goto("/")

  await expect(
    page.getByRole("heading", {
      name: "The customer should not leave the chat to",
    }),
  ).toBeVisible()
  await expect(
    page.getByRole("heading", {
      name: "You decide how the assistant works in the product.",
    }),
  ).toBeVisible()
  await expect(
    page.getByRole("heading", { name: "Nothing writes until they agree." }),
  ).toBeVisible()
  await expect(
    page.getByRole("heading", { name: "See it finish the request." }),
  ).toBeVisible()
  await expect(page.getByText("OpenAPI")).toHaveCount(0)
  await expect(page.getByText("Shadow DOM")).toHaveCount(0)
})

test("hero product scenes switch without jargon", async ({ page }) => {
  await page.goto("/")

  const tabs = page.getByRole("tablist", { name: "Product scenes" })
  await expect(
    tabs.getByRole("tab", { name: "Cancel a plan" }),
  ).toHaveAttribute("aria-selected", "true")
  await tabs.getByRole("tab", { name: "Export invoices" }).click()
  await expect(page.getByText("Q2-invoices.zip is ready").first()).toBeVisible()
  await tabs.getByRole("tab", { name: "Ask from docs" }).click()
  await expect(page.getByText("When does my plan renew?").first()).toBeVisible()
})

test("product capability tabs switch panels", async ({ page }) => {
  await page.goto("/")

  const tabs = page.getByRole("tablist", { name: "Product capabilities" })
  await expect(tabs.getByRole("tab", { name: "Knowledge" })).toHaveAttribute(
    "aria-selected",
    "true",
  )
  await expect(
    page.getByRole("heading", {
      name: "We read your pages. You keep the source of truth.",
    }),
  ).toBeVisible()

  await tabs.getByRole("tab", { name: "Control" }).click()
  await expect(
    page.getByRole("heading", { name: "A change waits on the customer." }),
  ).toBeVisible()
})

test("privacy and terms routes render", async ({ page }) => {
  await page.goto("/privacy")
  await expect(
    page.getByRole("heading", { name: "Privacy Policy" }),
  ).toBeVisible()

  await page.goto("/terms")
  await expect(
    page.getByRole("heading", { name: "Terms of Service" }),
  ).toBeVisible()
})
