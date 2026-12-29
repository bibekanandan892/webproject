import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { PageLumeMark } from "@/components/pagelume/pagelume-mark";

/** Header shared by the PageLume product page and its privacy policy. */
export function PageLumeTopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Back to portfolio"
            className="flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>
          <Link href="/pagelume/" className="flex items-center gap-2.5 font-semibold text-foreground">
            <PageLumeMark className="h-8 w-8" />
            PageLume
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex" aria-label="PageLume">
            <Link href="/pagelume/#look-up" className="hover:text-foreground">Look up</Link>
            <Link href="/pagelume/#listen" className="hover:text-foreground">Listen</Link>
            <Link href="/pagelume/privacy/" className="hover:text-foreground">Privacy</Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
