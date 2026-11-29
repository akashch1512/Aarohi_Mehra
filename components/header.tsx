"use client"

import { useEffect, useState } from "react"

const links = [
  { href: "#gallery", label: "Gallery" },
  { href: "#book", label: "Collaborate" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? "bg-cream/80 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Aarohi Mehra — home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-forest to-forest-deep shadow-sm">
            <span className="font-serif text-lg font-bold text-white">A</span>
          </span>
          <span className="hidden font-serif text-lg font-semibold text-ink sm:block">Aarohi Mehra</span>
        </a>

        <nav className="flex items-center gap-6 sm:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm font-medium text-ink/70 transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#book"
            className="rounded-full bg-caramel px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-caramel-dark"
          >
            Request a Demo
          </a>
        </nav>
      </div>
    </header>
  )
}
