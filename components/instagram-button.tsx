import { Instagram } from "lucide-react"

export default function InstagramButton() {
  return (
    <a
      href="https://instagram.com/aarohimehra_10"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Follow Aarohi on Instagram"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-3 sm:bottom-8 sm:right-8"
    >
      <span className="hidden translate-x-2 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink opacity-0 shadow-sm backdrop-blur transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Follow
      </span>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#C13584] shadow-lg transition-transform duration-300 group-hover:scale-[1.08] sm:h-14 sm:w-14">
        <Instagram className="h-6 w-6 text-white sm:h-7 sm:w-7" aria-hidden="true" />
      </span>
    </a>
  )
}
