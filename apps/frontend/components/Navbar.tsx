import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-black/10 dark:border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          اسراء النور
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/courses" className="text-sm opacity-80 hover:opacity-100">
            الدورات
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
