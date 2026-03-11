"use client"

import { useEffect, useRef, useState } from "react"

interface VideoItem {
  src: string
  title: string
  description: string
}

interface Props {
  videos: VideoItem[]
  onSlideChange?: (index: number) => void
}

export function VideoCarousel({ videos, onSlideChange }: Props) {
  const [index, setIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const next = () => {
    const newIndex = (index + 1) % videos.length
    setIndex(newIndex)
    onSlideChange?.(newIndex)
  }

  const prev = () => {
    const newIndex = (index - 1 + videos.length) % videos.length
    setIndex(newIndex)
    onSlideChange?.(newIndex)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.load()
    video.play().catch(() => {})

    const handleEnd = () => {
      next()
    }

    video.addEventListener("ended", handleEnd)

    return () => {
      video.removeEventListener("ended", handleEnd)
    }
  }, [index])

  return (
    <div className="relative w-full h-full">

      <video
        ref={videoRef}
        key={videos[index].src}
        className="w-full h-full object-contain"
        controls
        autoPlay
        muted
      >
        <source src={videos[index].src} type="video/mp4" />
      </video>

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2 rounded-full"
      >
        ◀
      </button>

      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2 rounded-full"
      >
        ▶
      </button>

    </div>
  )
}