"use client"

import { VideoCarousel } from "@/components/ui/video-carousel"
import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface AboutProps {
  mediaType?: "image" | "video"
  mediaSrc?: string
}

export function About({
  mediaType = "video",
  mediaSrc = "/Clients/Videos/NEWYORK.mp4",
}: AboutProps) {

  const items = [
<<<<<<< HEAD
    { src: mediaSrc, title: "AIRWELL", description: "Sample Airwell Product Shoot." },
    { src: "/Clients/Videos/Camou.mp4", title: "Camou", description: "Product shoot highlights and lighting setups." },
    { src: "/Clients/Videos/Momilo.mp4", title: "Momilo Mio", description: "Behind the scenes footage and team workflow." },
    { src: "/Clients/Videos/Pariscents.mp4", title: "Pariscents", description: "Innovative creative production and storytelling." },
    { src: "/Clients/Videos/Topshion.mp4", title: "Topshion", description: "Comprehensive brand showcase and portfolio." },
=======
    { src: mediaSrc, title: "NEWYORK ARMY", description: "NEWYORK ARMY SAMPLE VIDEO." },
    { src: "/Clients/Videos/CAMOU.mp4", title: "Camou", description: "Product shoot highlights and lighting setups." },
    { src: "/Clients/Videos/MOMILO.mp4", title: "Momilo Mio", description: "Behind the scenes footage and team workflow." },
    { src: "/Clients/Videos/PARISCENTS.mp4", title: "Pariscents", description: "Innovative creative production and storytelling." },
    { src: "/Clients/Videos/TOPSHION.mp4", title: "Topshion", description: "Comprehensive brand showcase and portfolio." },
>>>>>>> ef907ed (Videos)
  ]

  const files = [
    { src: "/Clients/Needs/RegistrationCert.png", alt: "Registration Certificate" },
    { src: "/Clients/Needs/CertRegistration.png", alt: "Certificate Registration" },
    { src: "/Clients/Needs/Cert.png", alt: "Certificate Business" },
  ]

  const [active, setActive] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalImage, setModalImage] = useState<string | null>(null)

  const { ref: aboutRef } = useScrollAnimation()

  const openModal = (src: string) => {
    setModalImage(src)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setModalImage(null)
  }

  return (
    <section ref={aboutRef} id="about" className="py-16 bg-card">
      <div className="container mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-[0.35em] text-gray-400">
            ABOUT US
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-20">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {files.map((file, i) => (
              <img
                key={i}
                src={file.src}
                alt={file.alt}
                className="w-full rounded-lg shadow-lg object-cover cursor-pointer max-h-72"
                onClick={() => openModal(file.src)}
              />
            ))}
          </div>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              <span className="text-white font-semibold text-xl">
                Alkhair PH
              </span>{" "}
              helps brands grow, sell smarter, and scale online.
            </p>

            <p>
              From Live Selling, Websites, Social Media Ads, Creative Content,
              Product Shoots, Fulfillment, and Analytics.
            </p>

            <p>
              Professional photos and videos that showcase your brand and drive engagement.
            </p>
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <h3 className="text-4xl md:text-6xl font-black text-white">
            CREATIVE PRODUCTION & PRODUCT SHOOT
          </h3>

          <div className="w-full border border-white/10 rounded-3xl overflow-hidden shadow-xl">

            <div className="aspect-video bg-black">

              {mediaType === "image" ? (
                <img
                  src={mediaSrc}
                  className="w-full h-full object-contain"
                />
              ) : (
                <VideoCarousel
                  videos={items}
                  onSlideChange={(i) => setActive(i)}
                />
              )}

            </div>

            <div className="text-center mt-4 pb-4">
              <p className="text-white font-semibold text-xl">
                {items[active]?.title}
              </p>
              <p className="text-gray-400 text-sm">
                {items[active]?.description}
              </p>
            </div>

          </div>

        </div>

        {modalOpen && modalImage && (
          <div
            className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
            onClick={closeModal}
          >
            <img
              src={modalImage}
              className="max-h-[90vh] max-w-[90vw] rounded-lg"
            />
          </div>
        )}

      </div>
    </section>
  )
}