import { HeadphoneCheck } from "@/components/headphone-check"
import { coreRelatedGuides, SEOGuideLayout } from "@/components/seo-guide-layout"
import { US_LIFETIME_PRICE, APPLE_AGGREGATE_SETTINGS_GUIDE, APPLE_BLUETOOTH_GUIDE, createPageMetadata } from "@/lib/site"

export const metadata = createPageMetadata({
  title: "How to Share Audio on a MacBook With Two Headphones",
  description:
    "Share Mac audio with two pairs of AirPods or Bluetooth headphones. Try a short sound check, fix silent headphones and set separate volumes in SoundShare.",
  pathname: "/audio-sharing-on-mac/",
})

const faqs = [
  {
    question: "Does a Mac have the same AirPods Audio Sharing button as iPhone?",
    answer:
      "No. macOS does not provide the same shared-listening flow shown on supported iPhones and iPads. SoundShare is a dedicated Mac app for selecting multiple audio outputs.",
  },
  {
    question: "What audio can SoundShare share?",
    answer:
      "SoundShare works with the Mac's output audio, so it is suited to music, films, podcasts, and browser video. It does not route microphone input.",
  },
  {
    question: "How many headphones can I select?",
    answer:
      "SoundShare is designed for multiple output devices. Practical limits depend on the Mac, the devices, their audio formats, and Bluetooth conditions.",
  },
  {
    question: "What does SoundShare cost?",
    answer:
      `The app includes a free 30-minute trial. The lifetime in-app purchase is ${US_LIFETIME_PRICE} in the US, with regional App Store pricing shown before purchase. There is no subscription.`,
  },
]

export default function AudioSharingOnMacPage() {
  return (
    <SEOGuideLayout
      eyebrow="Mac audio sharing"
      title="How to share audio on a Mac"
      description="Watching a movie together on one MacBook? Connect both pairs of headphones, select them in SoundShare and start listening. Try the sound check below to make sure you can both hear."
      pathname="/audio-sharing-on-mac/"
      demoStage="volume"
      faqs={faqs}
      sources={[
        {
          title: "Apple: Connect a Bluetooth device with your Mac",
          href: APPLE_BLUETOOTH_GUIDE,
          note: "How macOS exposes connected Bluetooth headphones before SoundShare can select them.",
        },
        {
          title: "Apple: Set aggregate-device sample rate and drift correction",
          href: APPLE_AGGREGATE_SETTINGS_GUIDE,
          note: "Apple's explanation of the shared sample-rate and clock-drift constraints managed by SoundShare.",
        },
      ]}
      relatedGuides={coreRelatedGuides.filter((guide) => guide.href !== "/audio-sharing-on-mac/")}
    >
      <section>
        <h2>How to play the same sound through both pairs</h2>
        <ol>
          <li>Open System Settings → Bluetooth. Check that both pairs say Connected on this Mac.</li>
          <li>Install SoundShare from the Mac App Store. Click its menu bar icon, select both headphones and click Start Listening.</li>
          <li>Play a short scene with dialogue. Adjust each pair in SoundShare so you can both hear it comfortably.</li>
          <li>When the movie ends, click Stop Listening. SoundShare restores the previous output.</li>
        </ol>
      </section>

      <HeadphoneCheck />

      <section>
        <h2>Both pairs are connected. Why can only one of us hear?</h2>
        <p>
          Bluetooth connects the headphones to your Mac. The Sound menu still sends audio to one
          output at a time. If selecting the second pair silences the first, choose both pairs
          together in SoundShare. If your video player has its own output selector, set it to the
          system default so it follows the Mac.
        </p>
        <p>
          For pairing help, see <a href="/connect-two-airpods-to-mac/">two pairs of AirPods</a> or{" "}
          <a href="/connect-multiple-bluetooth-headphones-to-mac/">mixed Bluetooth headphones</a>.
        </p>
      </section>

      <section>
        <h2>When Mac audio sharing is useful</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          {[
            ["A film on one MacBook", "Two people listen on their own headphones without using the speakers."],
            ["Travel", "Share music or a downloaded show in a plane, train, hotel, or waiting area."],
            ["Late-night listening", "Keep the room quiet while both listeners hear the same audio."],
            ["Reviewing media", "Let a friend or collaborator hear the same edit without passing headphones around."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>What can SoundShare control?</h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table>
            <thead>
              <tr><th>SoundShare does</th><th>SoundShare does not</th></tr>
            </thead>
            <tbody>
              <tr><td data-label="SoundShare does">Route Mac output to selected devices</td><td data-label="SoundShare does not">Route or combine microphones</td></tr>
              <tr><td data-label="SoundShare does">Give each output a volume control</td><td data-label="SoundShare does not">Remove all inherent Bluetooth latency</td></tr>
              <tr><td data-label="SoundShare does">Apply CoreAudio drift compensation</td><td data-label="SoundShare does not">Guarantee every possible device combination</td></tr>
              <tr><td data-label="SoundShare does">Show battery when devices report it</td><td data-label="SoundShare does not">Require a SoundShare account</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Can I do this without installing an app?</h2>
        <p>
          Yes. Audio MIDI Setup comes with macOS and can combine outputs. SoundShare puts both
          volume sliders in the menu bar and switches back when you finish.
          {" "}<a href="/soundshare-vs-multi-output-device/">Compare the two options</a>.
        </p>
      </section>

      <section>
        <h2>Choose the guide for your setup</h2>
        <div className="not-prose grid gap-4 sm:grid-cols-2">
          {[
            ["Two AirPods", "/connect-two-airpods-to-mac/", "Follow the complete SoundShare workflow for two pairs on one Mac."],
            ["Mixed headphones", "/connect-multiple-bluetooth-headphones-to-mac/", "Understand device discovery, formats, and mixed-model limitations."],
            ["How multi-device output works", "/mac-audio-output-multiple-devices/", "Read the product-level CoreAudio and cleanup explanation."],
            ["SoundShare or a manual configuration", "/soundshare-vs-multi-output-device/", "Compare repeat setup, volume, battery, privacy, cleanup, and cost."],
          ].map(([title, href, detail]) => (
            <a key={href} href={href} className="rounded-2xl border border-border bg-card p-5 no-underline transition hover:border-blue-300">
              <h3 className="font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
            </a>
          ))}
        </div>
      </section>
    </SEOGuideLayout>
  )
}
