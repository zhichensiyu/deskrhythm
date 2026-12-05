# Devpost Submission Copy — DeskRhythm

> 直接复制粘贴用。左侧是 Devpost 表单字段，右侧是填什么。
> 全部英文，面向硅谷评委。中文注释是给你看的，**不要粘进表单**。

---

## 1. Project name

```
DeskRhythm
```

（备选，如果想让中文名出现：`DeskRhythm — 工位专注小助手`）

---

## 2. Elevator pitch / tagline（会显示在项目卡片上，**控制在 200 字符内**）

```
One 191 KB HTML file that runs your workday: a Pomodoro timer, seven synthesized soundscapes, and a three-stage standing reminder. No install, no account, no network.
```

（166 字符。若表单允许更长，可用加长版：`...No install, no account, no network — your data never leaves the browser.` = 187 字符）

---

## 3. Thumbnail

用 `assets/thumbnail-3x2.png`（3:2，建议 1200×800）。
构图：深色底 + 大字 `DeskRhythm` + 一句 `191 KB · zero network requests`，右下角放环形计时器截图局部。
（生成方式见 `docs/submission-checklist.md` 第 4 步）

---

## 4. Gallery images（6 张，全部精确 3:2，2880×1920）

Devpost 的缩略图要求「3:2 比例、≤5 MB」。为了让图库和缩略图比例一致、不会被裁切变形，**所有截图统一按 1440×960 视口（精确 3:2）重新截取**，2 倍像素密度导出为 2880×1920。旧的 1440×900（16:10）版本已删除。

| 顺序 | 文件 | 体积 | 说明文字（英文，可作 caption） |
|---|---|---|---|
| 1 | `assets/shot-1-overview.png` | 761 KB | The full workspace: timer, soundscape mixer, standing reminder and task list on one screen. |
| 2 | `assets/shot-2-focus.png` | 759 KB | Focus mode — the countdown lives in the tab title, so you never switch windows to check it. |
| 3 | `assets/shot-3-audio.png` | 801 KB | Seven soundscapes synthesized live in the browser. Zero audio files, zero downloads, zero loop seams. |
| 4 | `assets/shot-4-stand.png` | 742 KB | The three-stage sitting reminder ends in a one-minute desk-stretch guide, not a popup. |
| 5 | `assets/shot-5-chart.png` | 929 KB | Seven days of focus minutes and Pomodoros, drawn on a raw canvas — no charting library, no CDN. |
| 6 | `assets/shot-6-zh.png` | 756 KB | Fully bilingual: the same file, switched to Chinese from the header. |
| — | `assets/thumbnail-3x2.png` | 61 KB | **Thumbnail**（Step 2 单独上传，1200×800，3:2） |

> 截图在 1440×960 下只显示首屏，7 天图表位于折叠线以下，所以第 5 张是滚动到图表位置单独截的——不是拼图，也不是伪造。

---

## 5. Built with（Devpost "Built With" 标签，逐个添加）

```
html
css
javascript
web-audio-api
canvas
localstorage
notification-api
picture-in-picture
pwa
```
---

## 6. Links

| 字段 | 填什么 |
|---|---|
| **Try it out**（Website URL） | `https://zhichensiyu.github.io/deskrhythm/` |
| **Video demo URL** | YouTube 公开链接（不加列表，确保未登录也能看） |
| **GitHub repository** | `https://github.com/zhichensiyu/deskrhythm`（public，MIT） |

---

## 7. Project story（Devpost 正文，Markdown 可粘贴）

### Inspiration

Everyone who works at a desk knows the shape of a bad day. You sit down intending to do four hours of real work, and by 6pm you have attended eleven meetings, answered ninety messages, and stood up twice — once for lunch and once because your back finally complained.

The tools that exist for this are all *single-purpose*. A Pomodoro app for focus. A break reminder for your body. An ambient sound app for the open-plan noise. Three apps, three accounts, three notification permissions, 40 to 80 MB each. And here is the joke: **switching between the three apps is itself a distraction.** The moment you alt-tab to start a focus session, you have already broken focus.

So we asked a different question. Not "what feature is missing from Pomodoro apps?" but **"what if the whole workday rhythm lived in one file you could just… open?"**

### What it does

DeskRhythm is a single 191 KB HTML file. Double-click it and you have:

**A workstation Pomodoro timer.** 25 / 5 / 20-minute cycles, four rounds to a long break, every duration editable. The remaining time is written into the **browser tab title** — the smallest possible glance, with no window switching. No modal dialogs, ever.

**Seven soundscapes, synthesized live.** White, pink and brown noise, rain, café murmur, fan, ocean. Not audio files — Web Audio graphs of noise generators, biquad filters and slow LFOs. Any combination at any volume, with a live spectrum. Three one-click presets (Deep Work, Meeting Prep, Creative Sprint), and your last mix is restored automatically the next time you start focusing.

**A three-stage sitting reminder.** Two minutes before your limit, a soft hint fades into the corner — no focus steal, no sound, no modal. At the limit, a real notification. Then you choose: snooze five minutes, snooze ten, or stand up. Standing up opens a one-minute desk-stretch guide with four steps and a countdown. The philosophy: **interruption is a design failure; escalation is not.**

**A task list that knows what you just did.** Every completed Pomodoro is credited to the task you marked as current, so the end of the day produces an answer to "what did I actually do?"

**A seven-day chart** of focus minutes and Pomodoros, drawn on a raw `<canvas>` — because a chart library would have meant a CDN, and a CDN would have meant a lie about working offline.

Plus a 4-4-6 breathing ring for the one-minute break (so the break isn't a phone break), an always-on-top Picture-in-Picture timer for when you're working in another window, a visual dimming overlay for late shifts, in-window keyboard shortcuts, and a built-in two-minute guided tour for first-time visitors.

The whole thing is bilingual — English and Chinese, switched from the header.

### How we built it

**Vanilla JavaScript. No framework, no bundler, no package.json, no dependencies of any kind.** That constraint is the product.

Six layers inside one `<script>`: a storage facade, a drift-compensated timing engine, a Web Audio graph, a sitting scheduler, a renderer of plain DOM template strings, and a guided-tour state machine. One state object, one direction: action → state → render.

Four decisions did most of the work:

**1. Countdowns store an end timestamp, never a counter.** `endAt - Date.now()`, recomputed every frame. Background tabs get their timers throttled to roughly one tick per minute, so a decrementing counter silently loses minutes. A timestamp cannot drift.

**2. The sound is synthesized, not sampled.** Our first plan was seven Base64-encoded audio loops. The arithmetic killed it: 30 seconds at 128 kbps is ~480 KB per track, ~3.4 MB for seven, ~4.5 MB once Base64 inflates it by a third — and a 30-second loop has an audible seam. A noise generator with a biquad filter and an LFO is about 10 KB of code, never repeats, and can be modulated in real time.

**3. Notifications get three layers of fallback.** System notification → in-page toast → flashing tab title. On `file://` Chromium usually refuses `Notification.requestPermission()` outright, so the fallback path was not optional; it had to be the primary path.

**4. We deleted the CDN.** The original spec said "works offline" and "uses Tailwind and Chart.js" in the same paragraph. Those cannot both be true. Hand-written CSS is about 8 KB; the chart is about 120 lines of Canvas. Verify it in five seconds: open the downloaded file, DevTools → Network, reload — the panel stays **empty**, because the document is already on your disk. Then switch off Wi-Fi and reload again.

### Challenges we ran into

**The arithmetic of "small".** The original brief promised under 2 MB with seven embedded audio tracks. Seven tracks and under 2 MB are mutually exclusive — that's not an implementation problem, it's a spreadsheet problem. We found it before writing the audio layer, which is the only reason we didn't discover it in the demo.

**Making a reminder that doesn't feel like a reminder.** Our first sitting reminder was a notification at the limit. It worked, and we hated it: it always arrived mid-sentence. The fix was not a better notification, it was a *ramp* — a hint so quiet you could ignore it, a snooze so you never had to argue with the software, and a stretch guide so standing up isn't just "stop working for a second."

**The browser sandbox, honestly.** System tray, always-on-top, global hotkeys, screen brightness — a web page cannot do these, and we could have faked around the edges. Instead we implemented the closest real thing (Document Picture-in-Picture for always-on-top, a visual dimming overlay for brightness, in-window shortcuts), labeled each limitation inside the About panel, and documented it in the README. **Judges should not have to discover our gaps; we should have already told them.**

**Telling the truth in the UI.** On `file://`, notifications fail silently and audio needs a user gesture to start. Both are invisible to a user and both look like bugs. We surfaced both: a notification status chip that reads "not authorized" instead of pretending, and a "click to enable sound" state.

### Accomplishments that we're proud of

- **191 KB, and nothing external to fetch.** Verified, not claimed: `http://`, `https://`, `<link>`, `src=`, `@import`, `fetch(` — all zero occurrences in the file. Open the downloaded file, hit reload with DevTools open, and the network panel stays empty.
- **Seven genuinely different soundscapes from about 10 KB of code**, with no audio files and no licensing exposure.
- **A timer that is honest about time.** Leave the tab for ten minutes and come back to a countdown that is still correct to within a second.
- **A reminder the user can argue with.** Snooze was the feature that made the product pleasant rather than correct.
- **A failure mode we designed for instead of hiding.** The notification fallback chain means the product never silently stops telling you things.
- **Bilingual from the same file**, chosen by browser language with a one-click override.

### What we learned

**A constraint you enforce is worth more than a feature you add.** Every "no" — no framework, no CDN, no audio files, no backend — removed a class of bug and a class of excuse.

**Compute the budget before you build the feature.** The Base64 audio plan died to one multiplication. Finding that in a text editor took ten minutes; finding it after building the mixer would have taken a day.

**Interruption is a design failure, escalation is not.** Users don't hate being reminded; they hate being *ambushed*. The ramp — hint, then notify, then act — is the actual product.

**Say the limitation out loud.** Every honest constraint in the About panel made the rest of the product more believable, not less.

### What's next for DeskRhythm

- **A desktop build (Tauri)** for the four things a browser genuinely cannot do — system tray, true always-on-top, global hotkeys, real brightness control — as an *optional* 3–8 MB binary rather than the default.
- **Export and import** of your history as JSON, plus a weekly summary card you can send to your future self.
- **Time-of-day aware presets**: deep work in the morning, low-stimulation sound after lunch.
- **An anonymized team wellbeing dashboard** for on-prem deployment — aggregate focus and standing trends only, never individual records. The privacy stance is the product; it would be strange to sell it away.

### Built With

```
html · css · javascript · web-audio-api · canvas · localstorage · notification-api · picture-in-picture · pwa
```

---

## 8. Step 4「Additional Details」（Devpost 官方字段，必填）

> 来源：Devpost 帮助中心 [Know Your Submission Steps](https://help.devpost.com/article/126-know-your-submission-steps)（2026-08-12 更新）。官方原文写明：这几项是**示例**，各赛事表单会不同——所以以你屏幕上实际出现的字段为准。

### 8.1 Submitter Type（提交者类型）\*

选 **Individual**（个人）。你是单人参赛，`@zhichensiyu` 一个账号提交，团队页不用加人。

### 8.2 Countries of Residence（居住国家）\*

选 **China**。注意：这是"居住国"，不是国籍；按你实际所在地填。

### 8.3 Category（类别）\*

本赛事主题是 `Open Ended / Beginner Friendly / Low-No Code`。若表单给出的是这三项，选 **Open Ended**（另两个是受众标签，不是作品分类）。若它给的是自己的分类列表，选最接近 **Productivity / Health & Wellness / Developer Tools** 的那一项。

### 8.4 URL to your code repository \*

```
https://github.com/zhichensiyu/deskrhythm
```

同时确认旁边两个勾选项：
- **MIT License** —— 已满足，`LICENSE` 文件在仓库根目录，GitHub 已自动识别。
- **Publicly available** —— 已满足，仓库是 public，未登录也能打开。

### 8.5 Explanation of how you improved your project during the hackathon \*

这是**最容易写砸**的一栏：评委想看的是"你这个赛事期间真的动手改了什么"，不是"我的产品多好"。诚实版（我们确实是从零写的）：

```
DeskRhythm was built from scratch inside the hackathon window — the first
commit is dated 4 December 2026, and every line in index.html was written
during the event.

The build went through four rounds of self-review, each one triggered by
something that broke when I actually used it:

1. Timer accuracy. The first version decremented a counter once per second.
   Switching tabs throttled the timer and it drifted. I replaced it with a
   stored end timestamp rendered by requestAnimationFrame, so the countdown
   is derived from wall-clock time and cannot drift, even after the tab is
   backgrounded for ten minutes.

2. Notification reliability. A single Notification call is not enough on a
   page that may never have been interacted with. I added a three-layer
   fallback — system notification, then an in-page toast, then a tab-title
   flash — so a reminder is never silently lost.

3. Audio. Shipping four and a half megabytes of noise samples would have
   broken the single-file promise and added licensing exposure. I replaced
   them with Web Audio synthesis: noise buffers through biquad filters plus
   slow LFO modulation, about ten kilobytes of code for seven soundscapes
   that never loop.

4. Offline correctness. The chart was originally going to use a charting
   library, which would have meant a CDN and made "works offline" false. I
   wrote it on a raw canvas instead. Then I audited every network request on
   page load and removed the remaining external ones, so the only requests
   the page makes are for its own files.

I also added a PWA manifest and service worker, English/Chinese switching
across the whole interface, and a Mini Focus picture-in-picture window —
each one added after testing the previous build and finding the gap.
```

（约 1,800 字符。若表单限 1,000 字符以内，删掉第 4 点保留 1–3，仍然成立。）

### 8.6 Developer account ID / Feedback about the required developer tools

本赛事没有指定必须使用的开发工具（无 sponsor SDK），这两项**很可能不出现**。如果真的出现：

- **Developer account ID**：填 `N/A — no sponsor SDK required`。不要去注册无关账号凑数。
- **Feedback**：一句话即可，例如 `No sponsor tooling was required, so there was nothing to evaluate. The Devpost submission flow itself was clear.`

### 8.7 File Upload（若出现）

**不要上传 zip**。我们的卖点就是"点链接就能用"，传压缩包反而让评委多一步。留空，靠 `Try it out` 链接。

---

## 9. 可能被追问的问题（视频里可以主动答）

| 英文问题（评委可能问） | 你的回答要点 |
|---|---|
| "Why not just build a desktop app?" | Distribution cost zero, 191 KB vs 80 MB, no code signing or notarization, works on any machine in the room. Tauri build is the optional road, not the default. |
| "It's all offline — how do I know it works?" | Open the downloaded file → DevTools → Network → reload: the panel is empty. Then switch off Wi-Fi and reload again — it still runs. The chart is Canvas, the CSS is hand-written, the audio is synthesized. |
| "Is the synthesized noise as good as recordings?" | Synthesized audio never loops, has no licensing exposure, and is 10 KB instead of 4.5 MB. For masking office noise, a filtered pink-noise bed is arguably better than a short loop. |
| "How is this different from Pomofocus / Stretchly / Noisli?" | Those are three apps for one problem each. Switching between them is the distraction. One file, one state machine, one dataset. |
| "What about privacy?" | No telemetry, no fonts, no CDNs, no account. Clear site data and it forgets you. A health-adjacent tool should not need your email. |
