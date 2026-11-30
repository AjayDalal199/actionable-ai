import { Link } from "@tanstack/react-router"

import { clearAccessToken, isLoggedIn } from "@/features/auth/session"
import { Button } from "@/shared/ui/button"

function goToLogin() {
  clearAccessToken()
  window.location.href = "/login"
}

export const ErrorComponent = () => {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center p-6 text-center"
      data-testid="error-component"
    >
      <p className="font-display text-6xl font-medium tracking-tight md:text-8xl">
        Error
      </p>
      <h1 className="page-title mt-4">Something went wrong</h1>
      <p className="text-muted-foreground mt-3 max-w-md text-base">
        Please try again.
      </p>
      <div className="mt-8">
        {isLoggedIn() ? (
          <Button onClick={goToLogin}>Log out</Button>
        ) : (
          <Button asChild>
            <Link to="/login">Go home</Link>
          </Button>
        )}
      </div>
    </div>
  )
}
