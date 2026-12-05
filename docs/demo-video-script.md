# Demo Video Script — DeskRhythm

**目标**：2 分 30 秒内让英文评委看懂「问题 → 产品 → 技术硬度 → 差异」。
**硬性要求**：公开可访问（YouTube/Vimeo 不设私享）、≤ 3 分钟、**必须出现产品真实运行的画面**、有旁白或字幕。

---

## 一、录制前 10 分钟准备

| 项 | 做法 |
|---|---|
| 浏览器 | Chrome / Edge，**新建干净的用户配置**（无插件、无书签栏：Ctrl+Shift+B 隐藏） |
| 窗口 | 1920×1080，浏览器全屏 F11 后 `Ctrl + 0` 重置缩放；界面语言切到 **EN** |
| 系统 | 隐藏桌面图标；关闭微信/QQ/邮件通知（Windows 专注助手 → 仅闹钟） |
| 预热 | **先点一次任意音轨并调一下音量**，确保 AudioContext 已激活（否则首次点击可能无声） |
| 数据 | 先手动完成 1 个短番茄，让图表有真实数据；或点「Load sample data」 |
| 久坐 | 把「间隔」临时改成 **10 秒**，方便现场演示三层递进 |
| 录屏 | Windows：`Win + G`（Xbox Game Bar）或 OBS；macOS：`Cmd+Shift+5` |
| 参数 | 1080p / 30fps / 麦克风单独轨；文件导出 MP4 (H.264) |
| 旁白 | 用手机备忘录对着念，或直接后期配音；**宁可慢，不要赶** |

---

## 二、分镜脚本（2:30）

> 左列是画面，右列是**英文旁白**（VO）。方括号是屏幕上要出现的英文字幕/大字。

### 0:00 – 0:12　钩子

| 画面 | 旁白 |
|---|---|
| 桌面只有一个 `index.html`。双击，浏览器瞬间打开完整界面。 | "This is one HTML file. No install, no account, no backend." |
| 鼠标指向任务栏网络图标，点「飞行模式」打开。画面无任何变化，计时照常。 | "And when I turn the network off — nothing changes. Not one feature." |

**屏幕大字**：`191 KB · 0 network requests`

### 0:12 – 0:30　问题

| 画面 | 旁白 |
|---|---|
| 画面上并排出现三个 App 图标（Pomodoro / Break reminder / Sound mixer），中间画三条切换箭头，箭头变成一团乱麻。 | "Focus apps, break reminders, and ambient sound are three separate apps today. Three accounts, three installs, eighty megabytes each. And switching between them *is* the distraction." |
| 切回 DeskRhythm 单屏全景。 | "So we put the whole workday rhythm in one file." |

### 0:30 – 1:05　番茄 + 标题栏倒计时

| 画面 | 旁白 |
|---|---|
| 点 **Start Focus**，环形进度启动。 | "Twenty-five minutes, five-minute break, a long break every four rounds — all editable." |
| **关键镜头**：切到另一个标签页（比如一个文档页），能清楚看到标签标题在倒数；再切回来，计时正确。 | "The countdown lives in the tab title. Look — I'm reading a document, and I can see my remaining time without switching windows. I come back ten minutes later and it's still exact, because we store an end timestamp, not a counter." |
| 快进到番茄结束 → 轻提示 + toast（不弹窗）。 | "When it ends: a quiet toast and a sound. No modal dialog, ever." |

**屏幕大字**：`No modal windows. Ever.`

### 1:05 – 1:32　声音

| 画面 | 旁白 |
|---|---|
| 依次打开 Rain、Brown noise，两条音量条各自拖动，频谱跳动。 | "Seven soundscapes: white, pink and brown noise, rain, café murmur, fan, ocean. Mix any of them, each with its own volume." |
| 点 **Deep Work** 预设 → 一键切换；再点 **Creative Sprint**。 | "Three one-click presets — and your last mix comes back automatically next time you focus." |
| 画面角落小字幕强调。 | "These aren't audio files. They're generated live with the Web Audio API — noise sources, filters and slow modulation. Ten kilobytes of code instead of four and a half megabytes of samples. They never loop, and there's nothing to license." |

**屏幕大字**：`Synthesized live · 10 KB · never loops`

### 1:32 – 2:00　久坐三层递进（**这是全场最有说服力的 30 秒**）

| 画面 | 旁白 |
|---|---|
| 久坐计时到「提前 2 分钟」→ 角落淡入一条软提示（不遮挡、不抢焦点）。 | "Two minutes before your limit, a hint fades into the corner. It doesn't steal focus, it doesn't make a sound. You can ignore it." |
| 到点 → 系统通知 + 页内提示，出现三个选项：Snooze 5 / Snooze 10 / Stand up。 | "At the limit, it escalates — and then it lets you argue with it. Snooze five minutes, snooze ten." |
| 点 **Stand up** → 1 分钟拉伸指引（四步 + 倒计时）。 | "Or stand up — and it gives you a one-minute desk stretch with four steps and a countdown, so the break is a real break and not a phone break." |
| 起身次数 +1，坐姿时长归零。 | "Sitting time and stand-ups are logged automatically." |

**屏幕大字**：`Interruption is a design failure. Escalation is not.`

### 2:00 – 2:18　任务联动 + 7 天图表

| 画面 | 旁白 |
|---|---|
| 在任务里点某一条设为当前任务，完成一个番茄，任务上的 🍅 数字 +1。 | "Every Pomodoro you finish is credited to the task you're on — so at 6pm you know what you actually did." |
| 鼠标划过 7 天柱状图。 | "Seven-day focus minutes and Pomodoros, drawn on a raw canvas — because a chart library would have meant a CDN, and a CDN would have made 'works offline' a lie." |

### 2:18 – 2:30　收尾

| 画面 | 旁白 |
|---|---|
| 打开**本地下载的那个文件**（地址栏是 `file:///…`），F12 → Network → 刷新 → 请求面板**空白**；再关掉 Wi-Fi 刷新一次，仍然正常运行。 | "This is the downloaded file — not a hosted page. DevTools, Network, reload: there is nothing to fetch. Wi-Fi off, reload again: still running. The CSS is hand-written, the chart is canvas, the audio is synthesized." |
| 切到右上角语言开关，中文界面出现。 | "It's bilingual — English and Chinese, from the same file." |
| 定格全景 + 标题。 | "No install, no account, no cloud. Your data never leaves the browser. DeskRhythm — the workstation that remembers you're a person." |

**屏幕大字**：`DeskRhythm · 191 KB · github.com/zhichensiyu/deskrhythm`

---

## 三、如果只能录 60 秒（备用短版）

| 时间 | 内容 | 旁白 |
|---|---|---|
| 0:00–0:10 | 双击打开 + 飞行模式 | "One HTML file. Zero network. Everything still works." |
| 0:10–0:25 | 番茄 + 标签栏倒计时（切走再切回） | "The timer lives in the tab title — no window switching, and it's accurate to the second because we store a timestamp." |
| 0:25–0:40 | 声音混音 + 预设 | "Seven soundscapes synthesized live in the browser. Ten kilobytes, no files, no loops." |
| 0:40–0:55 | 久坐三层 → 拉伸 | "A sitting reminder that escalates instead of ambushing: hint, notify, then snooze or stretch." |
| 0:55–1:00 | 图表 + 关掉 Wi-Fi 刷新仍可用 | "No CDN, no accounts, no installs. DeskRhythm." |

---

## 四、上传与提交

1. 导出 MP4，命名 `deskrhythm-demo.mp4`。
2. 传 YouTube，标题：`DeskRhythm — One HTML file for focus, sound and posture (Silicon Valley Buildathon)`。
3. 可见性选 **Public**（或 Unlisted —— 但**不要 Private**，Devpost 评委打不开等于没交）。
4. 描述里放：GitHub 链接、Live demo 链接、`Built with` 一行。
5. 拿到链接后填进 Devpost 的 **Video demo link** 字段。
6. **自查**：退出登录 / 用无痕窗口打开该链接，能播 → 才算过。

---

## 五、旁白中文对照（如果你想用中文旁白 + 英文字幕）

| 段落 | 中文稿 |
|---|---|
| 钩子 | 这是一个 HTML 文件。不用安装、不用注册、没有后端。我把网络关掉——所有功能照常。 |
| 问题 | 专注工具、久坐提醒、白噪音，今天是三个 App、三个账号、各八十兆。而在三个 App 之间切换，本身就是分心。 |
| 番茄 | 25 分钟专注、5 分钟休息、四轮后长休，全部可自定义。倒计时就在标签栏标题里——我在看文档，不切窗口也知道还剩多久。离开十分钟回来，它依然准确，因为我们存的是结束时间戳，不是递减计数器。 |
| 声音 | 七条音轨：白噪声、粉噪声、褐噪声、雨声、咖啡厅、风扇、海浪，可任意叠加、独立音量。它们不是音频文件，是浏览器实时合成的——十 KB 代码，替代四点五兆采样，永不循环，没有版权风险。 |
| 久坐 | 到点前两分钟，角落淡入一条提示，不抢焦点、不发声，你可以无视它。到点才升级为通知——然后它允许你讨价还价：延后五分钟、延后十分钟，或者站起来。站起来就给你一分钟四步拉伸。 |
| 收尾 | 打断是设计失败，升级不是。零请求、零账号、零安装，数据从不离开浏览器。DeskRhythm。 |
