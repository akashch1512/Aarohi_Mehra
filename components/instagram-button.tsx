"use client"

import { Instagram } from "lucide-react"

export default function InstagramButton() {
  return (
    <a
      href="https://instagram.com/aarohimehra_10"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-30 flex flex-col items-center gap-2 group"
    >
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#C13584] flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 cursor-pointer">
        <Instagram className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </div>
      <span className="text-xs sm:text-sm font-medium text-[#1a1a1a] opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Follow
      </span>
    </a>
  )
}
