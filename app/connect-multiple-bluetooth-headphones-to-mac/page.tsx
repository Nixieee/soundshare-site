import { coreRelatedGuides, SEOGuideLayout } from "@/components/seo-guide-layout"
import { APPLE_AGGREGATE_SETTINGS_GUIDE, APPLE_BLUETOOTH_GUIDE, createPageMetadata } from "@/lib/site"

export const metadata = createPageMetadata({
  title: "How to Use Two Bluetooth Headphones at Once on Mac",
  description:
    "Connect two pairs of Bluetooth headphones to one MacBook and play audio through both. Mix AirPods with other headphones and set each volume in SoundShare.",
  pathname: "/connect-multiple-bluetooth-headphones-to-mac/",
})

const faqs = [
  {
    question: "Can a Mac play through multiple Bluetooth headphones?",
    answer:
      "Yes. After macOS connects the headphones, SoundShare can select multiple available outputs for one shared-listening session.",
  },
  {
    question: "Can I mix AirPods with non-Apple headphones?",
    answer:
      "SoundShare is not limited to one brand. Compatibility depends on whether macOS exposes each device as an output and whether the selected devices support a workable shared audio format.",
  },
  {
    question: "Does SoundShare support Bluetooth speakers?",
    answer:
      "A Bluetooth speaker can be selected when macOS exposes it as a compatible audio output. The experience may differ from headphones because different hardware can have noticeably different inherent latency.",
  },
  {
    question: "Why does one device sound later than another?",
    answer:
      "Bluetooth devices buffer audio differently. SoundShare compensates for clock drift, but it cannot make two models with very different built-in latency physically identical.",
  },
]

export default function ConnectMultipleBluetoothHeadphonesPage() {
  return (
    <SEOGuideLayout
      eyebrow="Mixed headphone setups"
      title="How to use two Bluetooth headphones at once on Mac"
      description="You can use AirPods and a different pair of Bluetooth headphones together. Connect both to the same Mac, then select them in SoundShare to play the same audio at separate volumes."
      pathname="/connect-multiple-bluetooth-headphones-to-mac/"
      demoStage="volume"
      faqs={faqs}
      sources={[
        {
          title: "Apple: Connect a Bluetooth device with your Mac",
          href: APPLE_BLUETOOTH_GUIDE,
          note: "Apple's current pairing and connection guidance for Bluetooth outputs.",
        },
        {
          title: "Apple: Set aggregate-device sample rate and drift correction",
          href: APPLE_AGGREGATE_SETTINGS_GUIDE,
          note: "Why shared devices need a common sample rate and compensation for independent clocks.",
        },
      ]}
      verificationNote="Compatibility logic reviewed against SoundShare 2.2.1 on a MacBook Pro (M2 Pro), macOS 26.5.2. No untested headphone model is presented as verified."
      relatedGuides={coreRelatedGuides.filter(
        (guide) => guide.href !== "/connect-multiple-bluetooth-headphones-to-mac/"
      )}
    >
      <section>
        <h2>Connect both pairs to your MacBook</h2>
        <ol>
          <li>Open System Settings → Bluetooth. Put the first pair in pairing mode and click Connect. Repeat for the second.</li>
          <li>Check that both pairs still say Connected. If one switches back to a phone, disconnect it there and reconnect it on the Mac.</li>
          <li>Open SoundShare in the menu bar, select both outputs and click Start Listening.</li>
          <li>Play a short clip. Turn down one pair in SoundShare while the other listener checks that their volume stays the same.</li>
        </ol>
        <p>
          Try this with your own headphones during the free trial. If the two listeners hear
          dialogue at noticeably different times, try a different pair before buying.
          Bluetooth delay varies by model.
        </p>
      </section>

      <section>
        <h2>Can I use AirPods and Beats together on a MacBook?</h2>
        <p>
          You can use different brands when both pairs connect to your Mac as compatible audio
          outputs. Check that the headphones appear separately in SoundShare. Select both, start
          sharing and <a href="/audio-sharing-on-mac/#sound-check">check whether both pairs play</a>.
          A successful sound check confirms you can hear the audio. Try a video as well to check for delay.
        </p>
      </section>

      <section>
        <h2>What determines compatibility?</h2>
        <p>
          SoundShare asks CoreAudio for the output devices and formats that macOS currently exposes.
          A combination is most likely to work when every device stays connected and supports a
          compatible sample rate. That is more accurate than promising a brand list: firmware,
          macOS, and even the active Bluetooth profile can change what a device reports.
        </p>
        <div className="not-prose mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950 dark:border-amber-900 dark:bg-amber-950/35 dark:text-amber-100">
          SoundShare routes output audio only. If a headset switches into a call or microphone mode,
          its available audio format can change. For shared listening, keep microphone input on a
          separate device when possible.
        </div>
      </section>

      <section>
        <h2>Mixed models versus matching models</h2>
        <p>
          You can try mixed devices, but each Bluetooth model has its own buffering and inherent
          latency. SoundShare uses drift compensation so their clocks do not gradually separate.
          Matching or similar models may still feel closer because their built-in delays are more
          alike from the start.
        </p>
      </section>

      <section>
        <h2>Improve stability before a long session</h2>
        <ul>
          <li>Charge every headphone and keep it close to the Mac.</li>
          <li>Disconnect headphones from phones or tablets that may reclaim the connection.</li>
          <li>Turn off Bluetooth accessories you do not need if the wireless environment is crowded.</li>
          <li>Connect all outputs before opening or restarting SoundShare.</li>
          <li>Set individual volume in SoundShare instead of repeatedly changing the system output.</li>
        </ul>
      </section>

      <section>
        <h2>Troubleshooting a device that drops out</h2>
        <p>
          Stop the SoundShare session, reconnect the missing device in Bluetooth settings, and then
          reopen the app so it can refresh the current CoreAudio device list. If the same combination
          fails repeatedly, test each device separately; that distinguishes a connection problem from
          an incompatible multi-device format.
        </p>
      </section>
    </SEOGuideLayout>
  )
}
