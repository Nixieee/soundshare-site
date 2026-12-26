import { CopyMacLink } from "@/components/copy-mac-link"
import { US_LIFETIME_PRICE } from "@/lib/site"
import { Download } from "lucide-react"
import { AppStoreLink } from "@/components/app-store-badge"
import { ProductPreview } from "@/components/product-preview"

export function HeroSection() {
  return (
    <section className="simple-hero" aria-labelledby="hero-title">
      <div className="site-shell">
        <h1 id="hero-title">Share audio.<br />Together on <span>Mac.</span></h1>
        <p className="simple-intro">Two pairs of AirPods or headphones.<br className="mobile-break" /> Same audio. Your own volume.</p>
        <div className="simple-actions">
          <AppStoreLink className="download-button" campaign="homepage" placement="hero"><Download size={19} aria-hidden="true" />Download for Mac</AppStoreLink>
        </div>
        <p className="simple-fine-print">macOS 14+ · 30 minutes free<br className="sm:hidden" /><span className="hidden sm:inline"> · </span><span className="whitespace-nowrap">Then {US_LIFETIME_PRICE} once in the US</span></p>
        <CopyMacLink path="/" />
        <ProductPreview />
      </div>
    </section>
  )
}
