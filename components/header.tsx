"use client"

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-[#FAF8F3] to-transparent px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#2D5F4F] to-[#1A3A2E] flex items-center justify-center">
          <span className="text-white font-serif font-bold text-lg sm:text-xl">A</span>
        </div>
      </div>
    </header>
  )
}
