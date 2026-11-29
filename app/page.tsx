import Hero from "@/components/hero"
import Header from "@/components/header"
import InstagramButton from "@/components/instagram-button"
import MarqueeGallery from "@/components/marquee-gallery"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <MarqueeGallery />
      <Footer />
      <InstagramButton />
    </main>
  )
}
