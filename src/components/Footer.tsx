import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/drones", label: "Drones" },
  { href: "/anti-drones", label: "Anti-Drones" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.linkedin.com",
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5 2.5 2.5 0 0 0 4.98 3.5ZM3 9h4v12H3V9Zm7 0h3.84v1.71h.05c.54-1.02 1.86-2.1 3.83-2.1 4.1 0 4.86 2.7 4.86 6.2V21h-4v-5.42c0-1.29-.03-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.86V21h-4V9Z" />
      </svg>
    ),
  },
  {
    href: "https://x.com",
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.9 2H22l-6.8 7.77L23 22h-6.1l-4.77-6.25L6.66 22H3.55l7.27-8.3L1 2h6.26l4.3 5.68L18.9 2Zm-1.07 18h1.69L6.34 3.9H4.52L17.83 20Z" />
      </svg>
    ),
  },
  {
    href: "https://www.youtube.com",
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.5 7.2a3 3 0 0 0-2.1-2.12C19.5 4.5 12 4.5 12 4.5s-7.5 0-9.4.58A3 3 0 0 0 .5 7.2 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.12c1.9.58 9.4.58 9.4.58s7.5 0 9.4-.58a3 3 0 0 0 2.1-2.12A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-4.8ZM9.6 15.5v-7L16 12l-6.4 3.5Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#21569c]/25 bg-black">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="text-sm tracking-[0.2em] text-zinc-100">A16 INDUSTRIES</p>
            <p className="mt-1 text-xs text-zinc-300/80">
              Autonomous defense systems for contested airspace.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-4 text-xs text-zinc-300">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-zinc-100">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="rounded border border-zinc-700 p-2 text-zinc-300 transition hover:border-[#21569c] hover:text-zinc-100"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-zinc-500">(c) {new Date().getFullYear()} A16 INDUSTRIES</p>
      </div>
    </footer>
  );
}
