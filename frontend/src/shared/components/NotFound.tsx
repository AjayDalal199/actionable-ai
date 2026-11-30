import { Link } from "@tanstack/react-router"

import { clearAccessToken, isLoggedIn } from "@/features/auth/session"
import { Button } from "@/shared/ui/button"

function goToLogin() {
  clearAccessToken()
  window.location.href = "/login"
}

export const NotFound = () => {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center p-6 text-center"
      data-testid="not-found"
    >
      <p className="font-display text-6xl font-medium tracking-tight md:text-8xl">
        404
      </p>
      <h1 className="page-title mt-4">This page is not here</h1>
      <p className="text-muted-foreground mt-3 max-w-md text-base">
        The page you are looking for was not found.
      </p>
      <div className="mt-8 flex gap-2">
        {isLoggedIn() ? (
          <Button onClick={goToLogin}>Log out</Button>
        ) : (
          <Button asChild>
            <Link to="/">Go home</Link>
          </Button>
        )}
      </div>
    </div>
  )
}
