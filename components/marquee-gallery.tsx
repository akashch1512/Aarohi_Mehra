"use client"

import { motion } from "framer-motion"

export default function MarqueeGallery() {
  const images = ["2.png", "3.png", "4.png", "5.png", "1.png", "2.png", "3.png", "4.png"]

  return (
    <div className="w-full bg-[#FAF8F3] py-16 sm:py-24 overflow-hidden">
      <div className="mb-12 text-center px-4">
        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#1a1a1a] mb-4">Gallery</h2>
        <p className="text-lg text-[#8B7355] font-light">Moments that inspire</p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-4 sm:gap-6"
          animate={{ x: [0, -1920] }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`Gallery image ${index + 1}`}
                  className="w-72 h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Gradient fade edges */}
      <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-[#FAF8F3] to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-[#FAF8F3] to-transparent pointer-events-none" />
    </div>

  )
}
