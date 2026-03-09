import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Characteristics", href: "#characteristics" },
  { label: "Care Tips", href: "#care" },
  { label: "Fun Facts", href: "#facts" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <span className="text-2xl">🐾</span>
          <span>PugWorld</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#care"
          className={cn(buttonVariants(), "hidden md:inline-flex")}
        >
          Adopt a Pug
        </a>

        {/* Mobile nav */}
        <nav className="flex md:hidden items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-xs"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
