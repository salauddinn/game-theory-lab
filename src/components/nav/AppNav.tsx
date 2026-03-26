import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/missions", label: "Missions" },
  { href: "/lab", label: "Lab" },
  { href: "/glossary", label: "Glossary" },
];

export function AppNav() {
  return (
    <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
      <Link href="/" className="text-lg font-extrabold text-primary">
        🧪 GameTheoryLab
      </Link>
      <div className="flex items-center gap-6">
        <div className="flex gap-5 text-sm text-tertiary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
