<div align="center">

# DeskRhythm

### 工位专注小助手 · The workstation that remembers you're a person

**One HTML file that protects your focus, your back, and your sanity.**

No backend · No account · No install · **No CDN, no analytics, no API calls** · **191 KB**

</div>

<div align="center">
<img src="assets/shot-1-overview.png" alt="DeskRhythm — Pomodoro timer, Web Audio soundscape mixer, standing reminder and task list on one screen" width="760">
</div>

---

## The problem

You sit down at 9am. You stand up at 7pm. In between, three things quietly break:

1. **Your attention** is shredded by a desk with no edges — notifications, tabs, "just one more thing."
2. **Your body** files no complaint until it does. Nobody notices the fourth consecutive hour of sitting.
3. **Your environment** fights you. Open-plan noise, keyboard clatter, someone's call on speaker.

The usual answer is three separate apps — a Pomodoro timer, a break reminder, an ambient sound mixer — each with an account, a cloud sync, a 40–80 MB install, and its own notification permission. **Switching between them is itself the distraction.**

DeskRhythm collapses all three into **one file with one state machine and one local dataset.**

## What it does

| | |
|---|---|
| 🍅 **Workstation Pomodoro** | 25 / 5 / 20-minute cycles, four rounds to a long break, fully customizable. The countdown lives in the **browser tab title**, so you never switch windows to check it. |
| 🎧 **7-track synthesized soundscape** | White / pink / brown noise, rain, café murmur, fan, ocean — generated live with the Web Audio API. Mix any tracks, set each volume independently, watch the spectrum. **No audio files: nothing to download, no loop seam, no licensing.** |
| 🧍 **Three-stage sitting reminder** | A soft corner hint 2 minutes before your limit → a desktop notification at the limit → *snooze* or *stand up*. Standing up opens a 1-minute desk-stretch guide. Interruption is a design failure; escalation is not. |
| ✅ **Today's tasks** | A tiny task list where every completed Pomodoro is credited to the task you're on. |
| 📊 **7-day chart** | Focus minutes and Pomodoros per day, drawn on a raw `<canvas>` — no chart library. |
| 🎬 **2-minute guided demo** | A built-in tour that walks a first-time visitor through the whole product. |
| 🌬️ **Breathing mini-game** | A 4-4-6 breathing ring for the 1-minute break, so the break isn't a phone break. |
| 🪟 **Always-on-top mini window** | Document Picture-in-Picture timer, with an in-page draggable fallback. |

## Try it

- **Fastest:** download `index.html` and double-click it. Everything works offline, including sound.
- **Full experience** (system notifications + installable as an app): serve it over `http://localhost` — `node serve.cjs` or double-click `启动-体验版.bat`, then open `http://127.0.0.1:8848`.
- **Live:** `https://zhichensiyu.github.io/deskrhythm/`
- **Watch it:** [`demo/DeskRhythm-demo.mp4`](demo/DeskRhythm-demo.mp4) — 87 s, 1920×1080 @ 60 fps, 46.9 MB. English narration subtitles are burned in, with Chinese as a second line below. No login required.

> The interface ships in **English and Chinese** — the toggle is in the top-right corner. It picks your browser language on first load.

## Built with

`Vanilla JavaScript` · `Web Audio API` · `Canvas 2D` · `Notification API` · `Document Picture-in-Picture` · `localStorage` · `CSS Custom Properties`

**No framework. No bundler. No package.json. No CDN. No third-party code of any kind.** That is the product, not a limitation we worked around — see below.

## How it works

```
  View        plain DOM + template strings, no vDOM
  Guide       2-min tour: highlight + tooltip state machine
  Scheduler   sitting escalation + snooze queue
  Engine      timestamps + rAF, drift-compensated
  Audio       source -> filter -> gain -> analyser -> bus
  Store       localStorage facade: versioned, throttled

  One state object. One direction: action -> state -> render.
```

Four decisions worth explaining:

- **Countdowns store an end timestamp** (`endAt - now`), never a decrementing counter. Background tabs get throttled to one timer tick per minute; a counter would drift by minutes. A timestamp can't.
- **Sound is synthesized, not sampled.** White/pink/brown noise generators, biquad filtering, and slow LFOs produce seven distinct textures that **never loop**, cost ~10 KB of code instead of ~4.5 MB of Base64 audio, and carry no sample licensing.
- **Notifications have three layers of fallback.** System notification → in-page toast → tab-title flash. On `file://` the browser usually refuses `Notification.requestPermission()`, so the fallback isn't optional.
- **No CDN, ever.** A tool that promises to work offline cannot depend on a network fetch at startup. CSS is hand-written (~8 KB), the chart is ~120 lines of Canvas. Verify it in five seconds: open the downloaded file, DevTools → Network, reload — the panel stays **empty**, because the document is already on your disk. Then switch off Wi-Fi and reload again: it still runs.

## Your data

Everything lives in `localStorage` under one key. No telemetry, no analytics, no fonts, no pings. Clear your site data and the app forgets you completely — which is the point. **This is a health-adjacent tool; it should not need your email address.**

## Honest limitations

We would rather tell you than let you find out on stage:

| Want | Reality in a browser | What we did |
|---|---|---|
| System tray / minimize to tray | No API exists | Not implemented in the web build; planned for the optional Tauri wrapper |
| Window always-on-top | Partial | Document Picture-in-Picture (Chromium 116+), with a draggable in-page fallback |
| Global hotkey (works when unfocused) | No API exists | In-window shortcuts only (Space, Ctrl+1, Ctrl+2), labeled as such in the UI |
| Change screen brightness | No API exists | A visual dimming overlay, labeled as *visual* dimming |
| Notifications on `file://` | Blocked by origin rules | Three-layer fallback; full support over `http://localhost` |

## Run it locally

```bash
# nothing to install
node serve.cjs          # then open http://127.0.0.1:8848
```

Windows users can double-click `启动-体验版.bat`. Or just open `index.html` directly — no server required for the core experience.

## Project layout

```
index.html                 the entire application (one file, no build step)
manifest.json              PWA manifest — used only when served over http(s)
sw.js                      service worker — offline cache, same condition
serve.cjs                  optional local server (zero npm dependencies)
启动-体验版.bat              Windows launcher for the above
assets/                    screenshots, app icons, Devpost thumbnail
docs/                      design notes, demo script, submission material
```

## Deploy it yourself

There is nothing to build, so any static host works.

```bash
git clone https://github.com/zhichensiyu/deskrhythm.git
cd deskrhythm
node serve.cjs          # http://127.0.0.1:8848
```

To publish from your own account: fork this repo, then **Settings → Pages → Deploy from a branch → `main` / `(root)`**. About a minute later it is live at `https://<your-user>.github.io/deskrhythm/`.

On https the PWA layer switches itself on — installable, offline-capable, with working system notifications. On `file://` that layer stays off, and the file makes no requests at all.

## Roadmap

- **v1.1** — Tauri wrapper for tray, always-on-top, and real global hotkeys as an *optional* desktop build
- **v1.2** — JSON export/import, weekly summary card, streak tracking
- **v1.3** — time-of-day aware presets, output-device awareness
- **v2.0** — anonymized team wellbeing dashboard for on-prem deployment

## License

MIT — see [LICENSE](LICENSE).

---

<div align="center">
<sub>Built for the Silicon Valley Buildathon · 2026</sub>
</div>
