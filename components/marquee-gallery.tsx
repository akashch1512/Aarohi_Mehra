import Image from "next/image"

const images = ["/1.png", "/3.png", "/4.png", "/5.png", "/10.webp", "/image%20(3).webp"]

function GalleryTrack({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-5 pr-5 sm:gap-6 sm:pr-6" aria-hidden={duplicate ? "true" : undefined}>
      {images.map((src, index) => (
        <li
          key={src}
          className="group relative h-80 w-64 shrink-0 overflow-hidden rounded-2xl bg-cream shadow-md ring-1 ring-black/5 sm:h-96 sm:w-72"
        >
          <Image
            src={src}
            alt={duplicate ? "" : `Aarohi Mehra gallery image ${index + 1}`}
            fill
            sizes="(min-width: 640px) 18rem, 16rem"
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </li>
      ))}
    </ul>
  )
}

export default function MarqueeGallery() {
  return (
    <section id="gallery" className="relative w-full bg-sand py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto mb-12 max-w-3xl px-4 text-center sm:mb-16">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-taupe">Gallery</p>
        <h2 className="mb-4 font-serif text-4xl text-ink sm:text-5xl">Moments that inspire</h2>
        <p className="mx-auto max-w-xl font-light text-taupe">
          Work with the future of digital influence. Let Aarohi represent your brand with perfection.
        </p>
      </div>

      <div className="marquee relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-sand to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-sand to-transparent sm:w-32" />

        <div className="animate-marquee flex w-max">
          <GalleryTrack />
          <GalleryTrack duplicate />
        </div>
      </div>
    </section>
  )
}
