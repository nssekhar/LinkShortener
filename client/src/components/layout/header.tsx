import { Link, useLocation } from "wouter";

export function Header() {
  const [, setLocation] = useLocation();

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-md bg-transparent border-0 cursor-pointer"
            data-testid="link-home"
          >
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-semibold text-sm">LS</span>
            </div>
            <span className="font-semibold text-lg">LinkShort</span>
          </button>
          
          <nav className="flex items-center gap-2">
            <button
              onClick={() => setLocation("/")}
              className="px-4 py-2 text-sm font-medium hover-elevate active-elevate-2 rounded-md bg-transparent border-0 cursor-pointer"
              data-testid="link-dashboard"
            >
              Dashboard
            </button>
            <button
              onClick={() => setLocation("/healthz")}
              className="px-4 py-2 text-sm font-medium hover-elevate active-elevate-2 rounded-md bg-transparent border-0 cursor-pointer"
              data-testid="link-health"
            >
              Health
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
