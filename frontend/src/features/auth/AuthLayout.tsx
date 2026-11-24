import { Appearance } from "@/shared/components/Appearance"
import { Footer } from "@/shared/components/Footer"
import { Logo } from "@/shared/components/Logo"

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden border-r lg:flex lg:flex-col lg:justify-between lg:p-10 lg:pb-32">
        <BrandArt />
        <Logo to="/" className="relative z-10" />
        <div className="relative z-10 max-w-md">
          <p className="font-display text-4xl leading-[1.08] font-medium tracking-tight text-balance">
            An assistant that can finish the request.
          </p>
          <p className="text-muted-foreground mt-4 text-base leading-relaxed">
            Answers from your docs. Changes only after they agree.
          </p>
        </div>
        <p className="text-muted-foreground relative z-10 text-sm">
          For SaaS products
        </p>
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex items-center justify-between gap-4">
          <Logo to="/" className="lg:hidden" />
          <div className="ml-auto">
            <Appearance />
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">{children}</div>
        </div>
        <Footer />
      </div>
    </div>
  )
}

function BrandArt() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="border-border absolute top-[-30%] left-1/2 size-[42rem] -translate-x-1/2 rounded-full border" />
      <div className="absolute bottom-0 left-0 flex items-end">
        <span className="bg-primary block h-24 w-20" />
        <span className="block h-14 w-14 bg-[#ea580c]" />
        <span className="bg-primary-hover block h-[4.5rem] w-16" />
      </div>
      <span className="bg-primary absolute right-10 bottom-16 block size-12 rotate-45" />
    </div>
  )
}
