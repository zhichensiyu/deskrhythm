# 参赛提交清单 · Silicon Valley Buildathon

**截止：2026-12-16 12:45（GMT+8）** — 距今约 11 天。报名页显示 348–394 人参与、奖池 $500、主题 Open Ended / Beginner Friendly / Low-No Code、主办 Silicon Hacks Team、线上。

> ⚠️ 我在抓取 Devpost 规则页时被 Cloudflare 拦截（403），**赛事细则原文没读到**。下面的清单按 Devpost 标准提交流程 + 已核实的公开赛事信息编写，第 0 步的 4 条请你打开赛事页亲自核一遍——这 4 条一旦有出入，后面的材料可能要改。

---

## 第 0 步：先核实这 4 条（10 分钟，最高优先级）

打开赛事页 `https://silicon-valley-buildathon.devpost.com/` → 点 **Rules** 和 **FAQ**，确认：

- [ ] **0.1 项目必须在赛事窗口内（2026-11-08 起）从零开始做。** 我们的代码是 12-04 至 12-05 写的，合规；但**不要**把它说成"赛前就有的个人项目"，也不要贴更早的提交记录。
- [ ] **0.2 是否可以一件作品多处参赛。** 多数 Devpost 赛事禁止重复提交到同期其他比赛。若你已在本赛事外投过这个项目，先确认。
- [ ] **0.3 视频是否强制、是否限时长**（通常 ≤3 分钟，且必须出现产品真实运行画面）。
- [ ] **0.4 仓库是否必须公开、是否要求开源许可证**（我们已备好 MIT，见 `LICENSE`）。

> 顺带确认年龄/地区/团队人数限制（多数开放赛事：个人可参加、团队 ≤4 人）。

---

## 第 1 步：发布到 GitHub（30 分钟）

```bash
cd "C:\Users\王的天下\Desktop\工位专注小助手"

git init
git add .
git commit -m "DeskRhythm: one HTML file that protects focus, posture and sanity"

# 在 GitHub 网页端先建一个空仓库 deskrhythm（不要勾选 README/LICENSE）
git branch -M main
git remote add origin https://github.com/<你的用户名>/deskrhythm.git
git push -u origin main
```

**要点**
- 仓库必须 **Public**。
- 仓库名建议 `deskrhythm`，Description 填：`One 191 KB HTML file: Pomodoro, synthesized soundscapes, and a three-stage standing reminder. No backend, no account, no network.`
- Topics 加：`hackathon` `productivity` `pomodoro` `web-audio` `vanilla-js` `single-file` `privacy` `health`
- About 区右侧勾选 **Use your GitHub Pages website**（下一步会用到）。
- **设置仓库 License 显示**：仓库页 → 右侧齿轮 → License 应自动识别 MIT。

> 合规提醒：赛事要求"赛事窗口内的开发活动"。建议**保留真实的提交历史**，不要为了好看把提交时间压成一次。若你要在本机补一些小的改进提交，正常推即可。

---

## 第 2 步：开 GitHub Pages 拿到在线链接（10 分钟）

仓库 → **Settings → Pages** → Source 选 `Deploy from a branch` → Branch `main` / `/ (root)` → Save。

约 1 分钟后访问：`https://<你的用户名>.github.io/deskrhythm/`

**这一条非常重要**：
- 在线链接让评委**点开就能用**，不用下载。
- 走的是 `https`，所以**系统通知、PWA 安装、离线缓存全部可用**（file:// 下这三项会被浏览器禁用）。
- 提交前务必自己用**手机 4G 或另一台电脑**打开一次，确认能访问。

---

## 第 3 步：准备 4 张截图 + 1 张缩略图（40 分钟）

**必拍（英文界面，1920×1080 或更高）**

| 文件名 | 内容 | 状态 |
|---|---|---|
| `assets/screenshot-en.png` | 主界面全景（含待办与近 7 天图表） | ✅ 已生成（2880×3160 @2x） |
| `assets/screenshot-focus.png` | 番茄运行中，环形进度 + 标签栏倒计时 | ✅ 已生成（2880×1800 @2x） |
| `assets/screenshot-audio.png` | 三轨混音 + 频谱跳动 | ✅ 已生成（2880×1800 @2x） |
| `assets/screenshot-stand.png` | 1 分钟拉伸指引 | ✅ 已生成（2880×1800 @2x） |
| `assets/thumbnail-3x2.png` | **3:2 比例**缩略图（1200×800） | ✅ 已生成 |

> 以上均为无头浏览器实拍（英文界面、真实交互），直接上传即可。若你想要整页长图或深色/浅色变体，重跑 `docs/` 里的截图流程即可。

---

## 第 4 步：录 2 分 30 秒演示视频（2–3 小时，最耗时）

完整分镜、英文旁白、60 秒短版、中文字幕稿都在 [`demo-video-script.md`](demo-video-script.md)。

**最容易翻车的 5 个点**
1. 没先点一下音轨 → AudioContext 没激活 → **全程无声**。
2. 视频设成 Private → **评委打不开 = 没交**。
3. 超过 3 分钟 → 可能被判不合规。
4. 只放 PPT 不放真实操作 → 违反"必须展示运行中的项目"。
5. 没开飞行模式就讲"断网可用" → 说服力减半。

---

## 第 5 步：填 Devpost 表单（40 分钟）

全部文案已写好，直接复制：[`devpost-submission.md`](devpost-submission.md)

需要填的字段：
- [ ] Project name → `DeskRhythm`
- [ ] Elevator pitch
- [ ] Thumbnail（3:2）
- [ ] Gallery images ×4 + caption
- [ ] Built with（10 个标签）
- [ ] Try it out URL（Pages 链接）
- [ ] Video demo link（YouTube）
- [ ] GitHub repository
- [ ] Project story（Inspiration / What it does / How we built it / Challenges / Accomplishments / What we learned / What's next）
- [ ] 提交前点 **Preview** 通读一遍英文

---

## 第 6 步：提交前 30 分钟终检

**产品侧**
- [ ] 用无痕窗口打开 Pages 链接，界面默认英文
- [ ] 断网后刷新，若已装 PWA 则仍可用（断网演示的底气）
- [ ] 点击音轨能出声
- [ ] 点 Start 后标签栏出现倒计时
- [ ] 把久坐间隔改成 10 秒，走一遍三层递进 + 拉伸
- [ ] 图表有数据
- [ ] 切中文界面正常（评委里可能有中文使用者）

**材料侧**
- [ ] 视频链接在**无痕窗口**能播
- [ ] GitHub 仓库 Public，README 首屏能看懂
- [ ] LICENSE 被识别为 MIT
- [ ] 截图里没有出现中文残留（英文模式下）
- [ ] 没有把 API key / 个人路径 `/Users/王的天下/` 之类信息留在仓库里

> **检查个人路径**：`git grep -n "王的天下"` —— 应为空。（本仓库不含构建脚本，理论上不会命中。）

---

## 时间预算建议

| 日期 | 事项 |
|---|---|
| 12-05（今天） | 第 0–2 步：核实规则、推 GitHub、开 Pages |
| 12-06 ~ 12-08 | 第 4 步：录视频（留出重录时间） |
| 12-09 ~ 12-10 | 第 3 步：截图 + 缩略图 |
| 12-11 ~ 12-12 | 第 5 步：填表、通读英文 |
| 12-13 ~ 12-14 | 第 6 步：终检；**提前 2 天提交**，别卡 12-16 12:45 |
| 12-15 | 缓冲（Devpost 在截止前常拥堵） |

**最后一条建议**：**提前提交**。Devpost 在截止前 2 小时经常卡顿或报错，而"差 10 分钟没交上"是最常见也最没必要的失败方式。
