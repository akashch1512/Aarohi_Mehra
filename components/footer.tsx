const connectLinks = [
  { label: "Instagram", href: "https://instagram.com/aarohimehra_10" },
  { label: "Twitter", href: "https://twitter.com" },
  { label: "TikTok", href: "https://tiktok.com" },
]

const exploreLinks = [
  { label: "Home", href: "#top" },
  { label: "Gallery", href: "#gallery" },
  { label: "Collaborate", href: "#book" },
]

const linkClass = "text-sm text-white/70 transition-colors hover:text-white"
const headingClass = "mb-4 text-xs uppercase tracking-[0.2em] text-caramel"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest-deep py-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-forest to-forest-deep ring-1 ring-white/20">
                <span className="font-serif text-xl font-bold text-white">A</span>
              </div>
              <span className="font-serif text-xl">Aarohi Mehra</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Your next-gen AI influencer crafting authentic connections through innovative content and genuine
              engagement.
            </p>
          </div>

          {/* Connect */}
          <div>
            <h4 className={headingClass}>Connect</h4>
            <ul className="space-y-2">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className={headingClass}>Explore</h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-white/10 pt-8 md:flex-row md:justify-between">
          <p className="text-sm text-white/60">© {currentYear} Aarohi Mehra. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className={linkClass}>
              Privacy
            </a>
            <a href="#" className={linkClass}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
