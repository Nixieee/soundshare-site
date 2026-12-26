import { createOGImage, ogImageContentType, ogImageSize } from "@/lib/og-image"

export const alt = "Check both pairs of headphones on a Mac with SoundShare"
export const size = ogImageSize
export const contentType = ogImageContentType
export const dynamic = "force-static"

export default function Image() {
  return createOGImage({
    title: "Two pairs connected. Only one playing?",
    eyebrow: "Mac headphone sound check",
    detail: "Play two quick test sounds and find out what to try next.",
  })
}
