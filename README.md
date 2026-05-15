# 💻 SDEGrind — Daily Habit Tracker
### Built for SDE Fresher 2026 | Consistency Engine

Track your daily habits, build streaks, and stay consistent on your journey to landing your first SDE role.

---

## 🚀 Quick Setup (3 steps)

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production (optional)
```bash
npm run build
```
This creates a `dist/` folder you can deploy anywhere.

---

## 📱 Features

| Feature | Description |
|---|---|
| ✅ Daily Check-ins | Tap to mark each habit done for the day |
| 🔥 Streaks | Current streak + all-time best per habit |
| 🏅 Milestones | Badges at 3, 7, 14, 21, 30, 66, 100 days |
| 📊 30-Day History | Dot grid showing your consistency |
| 💾 Local Storage | Data saved in browser, persists forever |

### 4 Core Habits
- 🥗 **Nutrition** — Healthy meals today
- 💧 **Hydration** — 8 glasses of water
- ⚡ **Exercise** — 30+ mins workout
- 💻 **DSA/Dev** — 2+ hours coding/study

---

## 🌐 Deploy for Free (Recommended)

### Option A: Vercel (Easiest)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → Import project
3. Deploy — done! You get a permanent URL like `sde-habits.vercel.app`

### Option B: Netlify
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com) → Drag & drop the `dist/` folder
3. Done!

### Option C: GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build && npm run deploy
```

---

## 💡 Daily Usage Tips

1. **Morning** — Open the app, set your intention for the day
2. **Evening** — Check off what you completed
3. **Weekly** — Check the Streaks tab to review progress
4. **Monthly** — Use 30 Days view to spot patterns

---

## 🛠️ Customization

To add/modify habits, edit the `HABITS` array in `src/App.jsx`:

```js
const HABITS = [
  { id: "food", label: "Nutrition", icon: "🥗", color: "#4ade80", desc: "Healthy meals today" },
  // Add your own habit here:
  { id: "sleep", label: "Sleep", icon: "😴", color: "#f472b6", desc: "8 hours of sleep" },
];
```

---

> "Consistency is the bridge between goals and accomplishment." 
> Build one brick every day. Your 2026 offer letter is waiting.
