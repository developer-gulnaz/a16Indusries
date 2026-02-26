import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/drones", label: "Drones" },
  { href: "/anti-drones", label: "Anti-Drones" },
  { href: "/contact", label: "Contact us" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#21569c]/25 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.22em] text-zinc-100 sm:text-base"
        >
          A16 INDUSTRIES
        </Link>
        <ul className="flex items-center gap-2 text-xs text-zinc-300 sm:gap-5 sm:text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded px-2 py-1 transition duration-200 hover:text-zinc-100 hover:shadow-[0_0_14px_rgba(33,86,156,0.5)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
