"use client"

import { AudioLines, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { AppStoreLink } from "@/components/app-store-badge"
import { CopyMacLink } from "@/components/copy-mac-link"
import { US_LIFETIME_PRICE } from "@/lib/site"

const outcomes = [
  {
    label: "Only one pair",
    title: "Check the connection first",
    help: "Open System Settings → Bluetooth. If one pair is missing, disconnect it from any nearby phone, then reconnect it to your Mac. When both say Connected, select both in SoundShare and click Start Listening. Try the sound again.",
    link: "/connect-multiple-bluetooth-headphones-to-mac/",
    more: "Help with mixed headphones",
  },
  {
    label: "Both pairs",
    title: "Now check each volume",
    help: "In SoundShare, open Individual Volumes and turn down just one pair. Replay the test and ask the other listener if their volume stayed the same. If you’re happy with your current setup, you’re ready to watch.",
    link: "/mac-audio-output-multiple-devices/#volume",
    more: "Adjust volume on multiple outputs",
  },
  {
    label: "Neither pair",
    title: "Try one pair on its own",
    help: "Check that this tab is unmuted. In System Settings → Sound → Output, choose one pair and replay the test at a low volume. Repeat with the other pair. Once each works on its own, start a new sharing session with both selected.",
    link: "/support/",
    more: "Troubleshoot missing sound",
  },
  {
    label: "There’s a delay",
    title: "Compare with a scene you know",
    help: "Play a short scene with clear dialogue. Try each pair separately, then together. Bluetooth models can have different delays. SoundShare helps keep their clocks from drifting apart, but it can’t remove a headset’s built-in delay. Check before you buy.",
    link: "/connect-two-airpods-to-mac/",
    more: "Tips for two pairs of AirPods",
  },
]

export function HeadphoneCheck() {
  const [result, setResult] = useState<number | null>(null)
  const [playback, setPlayback] = useState<"ready" | "playing" | "finished" | "failed">("ready")
  const active = useRef<AudioContext | null>(null)

  useEffect(() => () => {
    const context = active.current
    active.current = null
    if (context) void context.close()
  }, [])

  async function play() {
    if (active.current) return
    setPlayback("playing")
    try {
      const context = new AudioContext()
      active.current = context
      await context.resume()
      if (active.current !== context) return
      // Send two short, identical low-level test pulses to the browser's current output.
      const start = context.currentTime + 0.1
      const tone = context.createOscillator()
      const gain = context.createGain()
      tone.frequency.value = 520
      tone.connect(gain).connect(context.destination)
      gain.gain.value = 0
      for (const time of [start, start + 0.55]) {
        gain.gain.setValueAtTime(0, time)
        gain.gain.linearRampToValueAtTime(0.06, time + 0.02)
        gain.gain.linearRampToValueAtTime(0, time + 0.29)
      }
      tone.onended = () => {
        if (active.current !== context) return
        setPlayback("finished")
        active.current = null
        void context.close()
      }
      tone.start(start)
      tone.stop(start + 0.9)
    } catch {
      const context = active.current
      active.current = null
      if (context) void context.close()
      setPlayback("failed")
    }
  }

  const answer = result === null ? null : outcomes[result]
  return (
    <section className="pair-check" id="sound-check" aria-labelledby="check-heading">
      <div className="check-caption"><AudioLines size={20} aria-hidden /> Headphone sound check</div>
      <h2 id="check-heading">Can you both hear it?</h2>
      <p>On your Mac, start with the volume low. Play two soft beeps and ask the other listener what they hear.</p>
      <button type="button" className="download-button" onClick={play} disabled={playback === "playing"}>
        <Play size={16} fill="currentColor" aria-hidden />
        <span aria-live="polite">{playback === "playing" ? "Playing…" : playback === "finished" ? "Play again" : "Play test sound"}</span>
      </button>
      {playback === "failed" && <p role="alert">This browser couldn’t start the sound. Try playing a short video, then choose your result below.</p>}
      <p className="check-note">Uses this browser’s current output. No microphone or device scan. This page can’t connect headphones.</p>
      <CopyMacLink path="/audio-sharing-on-mac/#sound-check" desktopLabel="Copy sound check link" />
      <div className="check-answers" role="group" aria-label="What did you hear?">
        {outcomes.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={i === result} aria-controls="check-answer" onClick={() => setResult(i)}>{label}</button>
        ))}
      </div>
      <div id="check-answer" aria-live="polite">
        {answer && (
          <div className="check-result">
            <h3>{answer.title}</h3>
            <p>{answer.help}</p>
            {result === 0 && (
              <div>
                <AppStoreLink campaign="sound-check" placement="guide-check" className="download-button">Try SoundShare for Mac</AppStoreLink>
                <p className="check-note">macOS 14+ · 30 minutes free · Then {US_LIFETIME_PRICE} once in the US</p>
              </div>
            )}
            <a href={answer.link}>{answer.more} →</a>
          </div>
        )}
      </div>
    </section>
  )
}
