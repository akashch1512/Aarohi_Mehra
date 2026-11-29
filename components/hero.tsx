"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { submitBooking } from "@/app/actions/submit-booking"

const BOOK_HASH = "#book"

const labelClass = "block text-[11px] font-mono font-normal text-white/80 mb-2 tracking-[0.08em] uppercase"
const inputClass =
  "w-full px-4 h-11 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-caramel/60 focus:border-transparent transition-colors text-sm"

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
})

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false)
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

  const openModal = () => {
    setIsOpen(true)
    if (window.location.hash !== BOOK_HASH) {
      window.location.hash = "book"
    }
  }

  const closeModal = useCallback(() => {
    setIsOpen(false)
    if (window.location.hash === BOOK_HASH) {
      history.replaceState(null, "", window.location.pathname + window.location.search)
    }
  }, [])

  // Open the modal from the URL hash (lets the header open it via <a href="#book">)
  useEffect(() => {
    const syncWithHash = () => {
      if (window.location.hash === BOOK_HASH) setIsOpen(true)
    }
    syncWithHash()
    window.addEventListener("hashchange", syncWithHash)
    return () => window.removeEventListener("hashchange", syncWithHash)
  }, [])

  // Body scroll lock + Esc to close while open
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isOpen, closeModal])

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
          closeModal()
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

  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[100svh] items-center bg-gradient-to-b from-cream to-sand px-4 sm:px-6 pt-28 pb-16 sm:pb-20"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden translate-x-4 translate-y-4 rounded-[2rem] border border-caramel/40 sm:block"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-sand shadow-xl shadow-taupe/10">
                <Image
                  src="/10.webp"
                  alt="Aarohi Mehra"
                  fill
                  priority
                  sizes="(min-width:1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Text & CTAs */}
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <motion.p
              {...fadeUp(0.1)}
              className="flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-taupe"
            >
              <span aria-hidden="true" className="h-px w-8 bg-caramel" />
              AI Influencer
            </motion.p>

            <motion.div {...fadeUp(0.15)} className="space-y-3">
              <h1 className="font-serif text-5xl font-bold leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
                Aarohi Mehra
              </h1>
              <p className="font-sans text-lg font-medium tracking-wide text-taupe sm:text-xl">@aarohimehra_10</p>
            </motion.div>

            <motion.p
              {...fadeUp(0.2)}
              className="max-w-md font-sans text-base font-light leading-relaxed text-ink/70 sm:text-lg"
            >
              Next-gen AI influencer redefining digital creativity. Authentic storytelling meets innovation.
            </motion.p>

            <motion.blockquote
              {...fadeUp(0.25)}
              className="max-w-md font-serif text-2xl italic leading-snug text-ink/85 sm:text-3xl"
            >
              &ldquo;Born to stand out, not scroll past.&rdquo;
            </motion.blockquote>

            <motion.div
              {...fadeUp(0.3)}
              className="flex flex-col items-center gap-3 pt-2 sm:flex-row lg:items-start"
            >
              <button
                type="button"
                onClick={openModal}
                className="inline-flex h-12 items-center justify-center rounded-full bg-caramel px-8 font-sans text-base font-medium tracking-wide text-white shadow-lg shadow-caramel/25 transition-colors duration-200 hover:bg-caramel-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel/60 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Request a Demo
              </button>
              <a
                href="https://instagram.com/aarohimehra_10"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-forest px-8 font-sans text-base font-medium tracking-wide text-forest transition-colors duration-200 hover:bg-forest hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                Follow on Instagram
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <div key="book-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              key="backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeModal}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              key="card"
              role="dialog"
              aria-modal="true"
              aria-labelledby="book-demo-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[calc(100svh-2rem)] overflow-y-auto rounded-3xl bg-gradient-to-br from-forest via-[#1F4F42] to-forest-deep shadow-2xl"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6 sm:top-6"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex flex-col items-center gap-8 p-6 sm:p-10 lg:flex-row lg:gap-16 lg:p-14">
                <div className="flex w-full flex-1 flex-col justify-center space-y-3">
                  <h2
                    id="book-demo-title"
                    className="pr-12 font-serif text-3xl font-bold leading-none text-white sm:text-4xl lg:text-5xl"
                  >
                    Book Your Demo
                  </h2>

                  <div className="space-y-4 pt-4 sm:space-y-6">
                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/15 sm:h-12 sm:w-12">
                        <svg
                          className="h-5 w-5 text-white sm:h-6 sm:w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm leading-[150%] text-white/90 sm:text-base">
                        Collaborate with a next-gen AI influencer who brings authenticity and innovation to your brand.
                      </p>
                    </div>
                    <div className="flex gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/15 sm:h-12 sm:w-12">
                        <svg
                          className="h-5 w-5 text-white sm:h-6 sm:w-6"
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
                      <p className="text-sm leading-[150%] text-white/90 sm:text-base">
                        Experience the future of digital influence with Aarohi&apos;s unique presence and engaging
                        content.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/15 pt-6 sm:mt-8 sm:pt-8">
                    <p className="mb-4 font-serif text-lg italic leading-[150%] text-white sm:text-xl lg:text-2xl">
                      &ldquo;Aarohi brings a fresh perspective to influencer marketing that feels authentic and
                      innovative.&rdquo;
                    </p>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 sm:h-12 sm:w-12">
                        <span className="font-serif text-sm font-bold text-white">AM</span>
                      </div>
                      <div>
                        <p className="text-base font-medium text-white sm:text-lg">Aarohi Mehra</p>
                        <p className="text-sm text-white/70">AI Influencer</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full flex-1">
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={inputClass}
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Work Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={inputClass}
                        placeholder="your@email.com"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row">
                      <div className="flex-1">
                        <label htmlFor="website" className={labelClass}>
                          Company Website
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className={inputClass}
                          placeholder="www.company.com"
                        />
                      </div>
                      <div className="w-full sm:w-36">
                        <label htmlFor="companySize" className={labelClass}>
                          Company Size
                        </label>
                        <select
                          id="companySize"
                          name="companySize"
                          value={formData.companySize}
                          onChange={handleInputChange}
                          className={`${inputClass} cursor-pointer appearance-none pr-9`}
                          style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 0.75rem center",
                            backgroundSize: "1rem",
                          }}
                        >
                          <option value="" className="bg-forest">
                            Select...
                          </option>
                          <option value="1-10" className="bg-forest">
                            1-10
                          </option>
                          <option value="11-50" className="bg-forest">
                            11-50
                          </option>
                          <option value="51-200" className="bg-forest">
                            51-200
                          </option>
                          <option value="201-500" className="bg-forest">
                            201-500
                          </option>
                          <option value="501+" className="bg-forest">
                            501+
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Tell us about your brand
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-caramel/60"
                        placeholder="How can Aarohi collaborate with you?"
                      />
                    </div>

                    {submitStatus === "success" && (
                      <div className="rounded-xl border border-green-500/30 bg-green-500/20 p-3">
                        <p className="text-sm text-green-100">{submitMessage}</p>
                      </div>
                    )}
                    {submitStatus === "error" && (
                      <div className="rounded-xl border border-red-500/30 bg-red-500/20 p-3">
                        <p className="text-sm text-red-100">{submitMessage}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-11 w-full rounded-full bg-white px-8 font-sans font-medium tracking-wide text-forest transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
