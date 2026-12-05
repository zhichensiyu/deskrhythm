# Judging Criteria Mapping — DeskRhythm

Devpost hackathons almost always score on the same four axes. This document maps each one to concrete, verifiable evidence in the submission, so nothing has to be taken on faith.

> Event: Silicon Valley Buildathon (Silicon Hacks Team) · Nov 8 – Dec 16, 2026 · Online · $500 · Themes: Open Ended, Beginner Friendly, Low/No Code.

---

## 1. Quality of the Idea

**What judges are asking:** *Is this a real problem, and is this an interesting angle on it?*

| Evidence | Where it lives |
|---|---|
| The insight isn't "another Pomodoro app" — it's that **switching between single-purpose tools is itself the distraction**. Three apps → one file. | Devpost story → *Inspiration* |
| The product thesis is a design principle, not a feature list: **"interruption is a design failure; escalation is not."** | The three-stage sit reminder, the snooze options, the stretch guide |
| Fits the event's *Open Ended* theme honestly: a health-and-focus tool for the 1 billion people who work at desks | README → *The problem* |

**One-line answer if asked:** *"Every existing tool solves one third of the problem, and the switching between them is the fourth problem. We removed the switching."*

---

## 2. Implementation (technical execution)

**What judges are asking:** *Does it actually work, and is the engineering credible?*

This is where the submission is strongest, because every claim is checkable in under a minute.

| Claim | How a judge verifies it in 10 seconds |
|---|---|
| **Zero third-party requests** | Open the downloaded file → DevTools → Network → reload → empty panel. On the hosted URL the only entries are the app's own files — no CDN, no fonts, no analytics. Then pull the network cable and reload. |
| **191 KB, single file** | Right-click the file → Properties. |
| **No dependencies at all** | The repo has no `package.json`, no `node_modules`, no CDN `<link>`, no `<script src>`. |
| **Seven soundscapes without audio files** | `git grep base64` → nothing. The audio is a Web Audio graph. |
| **Chart without a chart library** | `git grep chart.js` → nothing. It's ~120 lines of Canvas. |
| **Timer accuracy under tab throttling** | Switch tabs for 10 minutes, come back: still correct. We store `endAt - Date.now()`, not a counter. |
| **Bilingual, same file** | Toggle in the top-right corner. |
| **PWA-installable** | Open the GitHub Pages URL in Chrome → install icon in the address bar. |

**Engineering decisions that show judgment (and are worth saying out loud in the video):**

1. **Timestamps over counters** — background tabs throttle timers to ~1 tick/minute; counters drift by minutes, timestamps don't.
2. **Synthesis over samples** — the original Base64-audio plan computed to ~4.5 MB for seven 30-second loops, and would have had an audible loop seam. A noise generator + biquad filter + LFO is ~10 KB, never loops, and carries no licensing exposure.
3. **Three-layer notification fallback** — system notification → toast → tab-title flash, because `file://` origins usually refuse `Notification.requestPermission()`.
4. **Six explicit layers, one state object** — store / engine / audio / scheduler / render / guide, one direction: action → state → render. No framework, because a framework would have needed a build step, and a build step would have broken "double-click the file."

---

## 3. Impact / Real-world usefulness

**What judges are asking:** *Would anyone actually use this, and does it change anything?*

| Dimension | Evidence |
|---|---|
| **Reach** | Anyone with a desk job and a browser: office workers, students, remote workers. No signup barrier at all — the entire funnel is "double-click." |
| **Behavior change is instrumented, not asserted** | Pomodoros completed, focus minutes, sitting minutes, and stand-ups are logged per day and charted over seven days. A user can see whether the tool changed their week. |
| **Health-adjacent, privacy-critical** | Sitting time and focus patterns are health data. It should not require an account. No telemetry, no analytics, no fonts, no pings — verifiable by the network panel. |
| **Deployable inside a company today** | IT departments reject browser extensions and unknown installers. A single static HTML file on an intranet share is the one artifact that never needs approval. |
| **Low barrier to the "no code" theme** | The file runs from a USB stick, a shared drive, or an email attachment. No admin rights, no package manager, no Node installed. |

**The honest impact statement:** this will not cure burnout. It will make one specific failure — *sitting for four hours without noticing* — impossible to do silently. That's a narrow, real, testable improvement, which is better than a broad, untestable one.

---

## 4. Design / User experience

**What judges are asking:** *Is it pleasant, coherent, and finished-looking?*

| Element | Detail |
|---|---|
| **One screen, no scrolling** at 1280 px — the whole workspace is visible at a glance, because a desk tool must answer "what's my state?" in one look. |
| **Dark base + a single warm accent** — low glare for long sessions; the accent marks only what is live. |
| **Typography as state** — the countdown is the largest object on screen; everything else is secondary. |
| **No modal dialogs anywhere.** Alerts are toasts (2.5 s, non-blocking) or a fading corner hint. |
| **A built-in 2-minute guided tour** so a first-time visitor understands the whole product without reading anything. |
| **Bilingual with a one-click toggle**, chosen automatically from the browser language. |
| **Honest UI**: the notification chip reads "not authorized" instead of pretending; the dimming control is labeled *visual* dimming; the shortcuts are labeled *window-focused only*. |

Screenshots: `assets/shot-1-overview.png`, `assets/shot-2-focus.png`, `assets/shot-3-audio.png`, `assets/shot-4-stand.png`, `assets/shot-5-chart.png`, `assets/shot-6-zh.png` (all 2880×1920, exactly 3:2).

---

## 5. X-factor — what makes this memorable

Judges review dozens of projects. Three things here are quotable:

1. **"Interruption is a design failure; escalation is not."** A product principle you can feel in the demo: a hint you can ignore, a notification you can argue with, and a stretch guide instead of a scold.
2. **The 5-second proof.** Open DevTools, reload, see zero requests. Most "offline" claims in hackathons are aspirational; this one is a screenshot.
3. **Deleting the CDN.** We removed two dependencies the original spec called for, because they contradicted the product's central promise. *Adding* features is common; *removing* a dependency to keep a promise is a judgment call judges remember.

---

## 6. Scoring checklist against a typical rubric

| Criterion (typical weight) | Our position | Confidence |
|---|---|---|
| Originality / Idea (25%) | Strong — the "switching is the distraction" thesis is specific and defensible | High |
| Technical implementation (25%) | Strong — Web Audio synthesis, drift-free timing, zero-dependency, verifiable | High |
| Impact / Usefulness (25%) | Good — universal problem, zero-friction distribution, instrumented behavior change | High |
| Design / UX (25%) | Good — coherent single-screen, non-blocking alerts, guided tour, bilingual | Medium-High |
| Bonus: theme fit (Beginner Friendly / Low-No-Code) | Strong — a single file anyone can open, fork, and edit | High |

**Where we are weakest, and how to cover it:** the *Design* score depends on the live demo looking polished in the first ten seconds. Make sure the first frame the judge sees has data in the chart (use "Load sample data"), sound running, and the English UI. A beautiful interface with an empty chart reads as "unfinished."

---

## 7. Three sentences to keep in your pocket

- *"One file, zero requests, zero accounts — and it does the job of three apps."*
- *"The timer is in your tab title, so you never leave what you're doing to check it."*
- *"The reminder escalates, but it never ambushes you — you can always say 'five more minutes.'"*
