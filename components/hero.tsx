"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { submitBooking } from "@/app/actions/submit-booking"

export default function Hero() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    companySize: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [submitMessage, setSubmitMessage] = useState("")

  const handleExpand = () => {
    setIsExpanded(true)
  }

  const handleClose = () => {
    setIsExpanded(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const result = await submitBooking({
        name: formData.name,
        email: formData.email,
        phone: formData.website,
        service: formData.companySize,
        message: formData.message,
      })

      if (result.success) {
        setSubmitStatus("success")
        setSubmitMessage("Thank you! Your demo request has been submitted.")
        // Reset form
        setFormData({
          name: "",
          email: "",
          website: "",
          companySize: "",
          message: "",
        })
        // Close modal after 2 seconds
        setTimeout(() => {
          setIsExpanded(false)
          setSubmitStatus("idle")
        }, 2000)
      } else {
        setSubmitStatus("error")
        setSubmitMessage(result.error || "Failed to submit form. Please try again.")
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      setSubmitStatus("error")
      setSubmitMessage("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isExpanded])

  return (
    <>
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-20 pt-24 sm:pt-32 bg-gradient-to-b from-[#FAF8F3] to-[#F5F1E8]">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Image Section - Static */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center relative"
          >
            <motion.img
              src="1.png"
              alt="Aarohi Mehra"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-sm lg:max-w-md object-cover rounded-2xl"
            />
          </motion.div>

          {/* Text & CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6 sm:gap-8"
          >
            <div className="space-y-3">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#1a1a1a] leading-tight">
                Aarohi Mehra
              </h1>
              <p className="text-lg sm:text-xl text-[#8B7355] font-medium tracking-wide">@aarohimehra_10</p>
            </div>

            <p className="text-base sm:text-lg text-[#4a4a4a] leading-relaxed font-light max-w-md">
              Next-gen AI influencer redefining digital creativity. Authentic storytelling meets innovation.
            </p>

            <blockquote className="text-2xl sm:text-3xl font-serif text-[#2d2d2d] italic leading-snug max-w-md">
              "Born to stand out, not scroll past."
            </blockquote>

            <AnimatePresence initial={false}>
              {!isExpanded && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="pt-4"
                >
                  <motion.button
                    onClick={handleExpand}
                    className="px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-medium text-white bg-[#C4956A] hover:bg-[#B5865A] rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 tracking-wide font-sans"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Request a Demo
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Book a Demo Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 sm:mt-20 lg:mt-24 text-center max-w-2xl mx-auto px-4"
        >
          <p className="text-lg sm:text-xl text-[#4a4a4a] leading-relaxed font-light">
            Work with the future of digital influence. Let Aarohi represent your brand with perfection.
          </p>
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-2">
            <motion.div
              layoutId="cta-card"
              transition={{ duration: 0.3 }}
              style={{
                borderRadius: "24px",
              }}
              layout
              className="relative flex h-full w-full overflow-y-auto bg-gradient-to-br from-[#2D5F4F] via-[#1F4F42] to-[#0F2E28] transform-gpu will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="relative z-10 flex flex-col lg:flex-row h-full w-full max-w-[1100px] mx-auto items-center p-6 sm:p-10 lg:p-16 gap-8 lg:gap-16"
              >
                <div className="flex-1 flex flex-col justify-center space-y-3 w-full">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-none">
                    Book Your Demo
                  </h2>

                  <div className="space-y-4 sm:space-y-6 pt-4">
                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/15 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base text-white leading-[150%]">
                          Collaborate with a next-gen AI influencer who brings authenticity and innovation to your
                          brand.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/15 flex items-center justify-center">
                        <svg
                          className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base text-white leading-[150%]">
                          Experience the future of digital influence with Aarohi's unique presence and engaging content.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-white/15">
                    <p className="text-lg sm:text-xl lg:text-2xl text-white leading-[150%] mb-4">
                      "Aarohi brings a fresh perspective to influencer marketing that feels authentic and innovative."
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 flex items-center justify-center">
                        <span className="text-white font-serif text-lg font-bold">AM</span>
                      </div>
                      <div>
                        <p className="text-base sm:text-lg lg:text-xl text-white font-medium">Aarohi Mehra</p>
                        <p className="text-sm sm:text-base text-white/70">AI Influencer</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all text-sm h-10"
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                      >
                        Work Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all text-sm h-10"
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <label
                          htmlFor="website"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          Company Website
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all text-sm h-10"
                          placeholder="www.company.com"
                        />
                      </div>
                      <div className="sm:w-32 w-full">
                        <label
                          htmlFor="companySize"
                          className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                        >
                          Company Size
                        </label>
                        <select
                          id="companySize"
                          name="companySize"
                          value={formData.companySize}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/40 transition-all appearance-none cursor-pointer text-sm h-10"
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 0.75rem center",
                            backgroundSize: "1rem",
                          }}
                        >
                          <option value="" className="bg-[#2D5F4F]">
                            Select...
                          </option>
                          <option value="1-10" className="bg-[#2D5F4F]">
                            1-10
                          </option>
                          <option value="11-50" className="bg-[#2D5F4F]">
                            11-50
                          </option>
                          <option value="51-200" className="bg-[#2D5F4F]">
                            51-200
                          </option>
                          <option value="201-500" className="bg-[#2D5F4F]">
                            201-500
                          </option>
                          <option value="501+" className="bg-[#2D5F4F]">
                            501+
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-[10px] font-mono font-normal text-white mb-2 tracking-[0.5px] uppercase"
                      >
                        Tell us about your brand
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-all resize-none text-sm"
                        placeholder="How can Aarohi collaborate with you?"
                      />
                    </div>

                    {submitStatus === "success" && (
                      <div className="p-3 rounded-lg bg-green-500/20 border border-green-500/30">
                        <p className="text-sm text-green-100">{submitMessage}</p>
                      </div>
                    )}
                    {submitStatus === "error" && (
                      <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30">
                        <p className="text-sm text-red-100">{submitMessage}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-2.5 rounded-full bg-white text-[#2D5F4F] font-medium hover:bg-white/90 transition-colors tracking-wide font-sans h-10 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </form>
                </div>
              </motion.div>

              <motion.button
                onClick={handleClose}
                className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center text-white bg-white/15 transition-colors hover:bg-white/25 rounded-full"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      
    </>
  )
}
