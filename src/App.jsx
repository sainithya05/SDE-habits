import { useState, useEffect } from "react";
import "./index.css";

const HABITS = [
  { id: "food", label: "Nutrition", icon: "🥗", color: "#4ade80", desc: "Healthy meals today" },
  { id: "water", label: "Hydration", icon: "💧", color: "#38bdf8", desc: "8 glasses of water" },
  { id: "exercise", label: "Exercise", icon: "⚡", color: "#f97316", desc: "30+ mins workout" },
  { id: "study", label: "DSA/Dev", icon: "💻", color: "#a78bfa", desc: "2+ hours coding/study" },
];

const today = () => new Date().toISOString().slice(0, 10);
const formatDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

function loadData() {
  try {
    const raw = localStorage.getItem("sde_habits_v1");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveData(data) {
  try {
    localStorage.setItem("sde_habits_v1", JSON.stringify(data));
  } catch {}
}

function computeStreak(habitId, data) {
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (data[key]?.[habitId]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return streak;
}

function computeLongest(habitId, data) {
  const keys = Object.keys(data).sort();
  let longest = 0,
    cur = 0;
  for (let i = 0; i < keys.length; i++) {
    if (data[keys[i]]?.[habitId]) {
      cur++;
      longest = Math.max(longest, cur);
    } else cur = 0;
  }
  return longest;
}

function getLast30Days() {
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export default function HabitTracker() {
  const [data, setData] = useState(loadData);
  const [activeView, setActiveView] = useState("today");
  const [celebrating, setCelebrating] = useState(null);

  const todayKey = today();
  const todayData = data[todayKey] || {};

  useEffect(() => {
    saveData(data);
  }, [data]);

  const toggle = (habitId) => {
    const wasOn = !!todayData[habitId];
    setData((prev) => {
      const next = {
        ...prev,
        [todayKey]: { ...prev[todayKey], [habitId]: !wasOn },
      };
      return next;
    });
    if (!wasOn) {
      setCelebrating(habitId);
      setTimeout(() => setCelebrating(null), 800);
    }
  };

  const last30 = getLast30Days();
  const completedToday = HABITS.filter((h) => todayData[h.id]).length;
  const allDone = completedToday === HABITS.length;

  const totalDays = Object.keys(data).length;
  const perfectDays = Object.keys(data).filter((k) =>
    HABITS.every((h) => data[k][h.id])
  ).length;

  const getPerfectStreak = () => {
    let s = 0;
    let d = new Date();
    while (true) {
      const k = d.toISOString().slice(0, 10);
      if (HABITS.every((h) => data[k]?.[h.id])) {
        s++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return s;
  };

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <div className="header-inner">
          <div className="header-left">
            <div className="app-title">
              SDE<span className="accent">Grind</span>
            </div>
            <div className="app-subtitle">FRESHER 2026 · CONSISTENCY ENGINE</div>
          </div>
          <div className="header-right">
            <div className="header-date">{formatDate(todayKey)}</div>
            <div className={`header-status ${allDone ? "done" : ""}`}>
              {allDone ? "🔥 PERFECT DAY!" : `${completedToday}/4 done`}
            </div>
          </div>
        </div>
        <div className="header-inner">
          <div className="progress-bar-bg">
            <div
              className={`progress-bar-fill ${allDone ? "all-done" : ""}`}
              style={{ width: `${(completedToday / 4) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="content">
        <div className="tabs">
          {[
            ["today", "Today"],
            ["streaks", "Streaks"],
            ["history", "30 Days"],
          ].map(([v, label]) => (
            <button
              key={v}
              className={`tab ${activeView === v ? "active" : ""}`}
              onClick={() => setActiveView(v)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TODAY */}
        {activeView === "today" && (
          <div className="fade-up">
            <div className="habit-list">
              {HABITS.map((h) => {
                const done = !!todayData[h.id];
                const streak = computeStreak(h.id, data);
                return (
                  <button
                    key={h.id}
                    className={`habit-btn ${done ? "done" : ""} ${celebrating === h.id ? "pop" : ""}`}
                    style={{
                      "--h-color": h.color,
                    }}
                    onClick={() => toggle(h.id)}
                  >
                    <div className="habit-icon">{h.icon}</div>
                    <div className="habit-info">
                      <div className="habit-label" style={{ color: done ? h.color : "#94a3b8" }}>
                        {h.label}
                      </div>
                      <div className="habit-desc">{h.desc}</div>
                    </div>
                    <div className="habit-right">
                      {streak > 0 && (
                        <div className="streak-badge" style={{ color: streak >= 7 ? "#f97316" : h.color }}>
                          {streak >= 7 ? "🔥" : "⚡"} {streak}d
                        </div>
                      )}
                      <div
                        className={`check-circle ${done ? "checked" : ""}`}
                        style={done ? { background: h.color, borderColor: h.color } : {}}
                      >
                        {done ? "✓" : ""}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="motivation-box">
              <div className="section-label">TODAY'S MOTIVATION</div>
              <div className="motivation-text">
                {allDone
                  ? "🎯 Full day locked in. This is what separates you from the rest."
                  : completedToday >= 2
                  ? "💪 Halfway there. SDE roles go to those who show up every day."
                  : "🚀 Your 2026 offer letter is built one habit at a time. Let's go."}
              </div>
            </div>

            <div className="stats-row">
              <div className="stat-box">
                <div className="stat-num purple">{perfectDays}</div>
                <div className="stat-label">PERFECT DAYS</div>
              </div>
              <div className="stat-box">
                <div className="stat-num blue">{totalDays}</div>
                <div className="stat-label">DAYS TRACKED</div>
              </div>
              <div className="stat-box">
                <div className="stat-num green">{getPerfectStreak()}</div>
                <div className="stat-label">PERFECT STREAK</div>
              </div>
            </div>
          </div>
        )}

        {/* STREAKS */}
        {activeView === "streaks" && (
          <div className="fade-up">
            <div className="section-label" style={{ marginBottom: 16 }}>
              CURRENT & BEST STREAKS
            </div>
            <div className="habit-list">
              {HABITS.map((h) => {
                const streak = computeStreak(h.id, data);
                const longest = computeLongest(h.id, data);
                const pct = longest > 0 ? (streak / longest) * 100 : 0;
                const milestones = [3, 7, 14, 21, 30, 66, 100];
                return (
                  <div key={h.id} className="streak-card">
                    <div className="streak-top">
                      <span className="streak-icon">{h.icon}</span>
                      <span className="streak-name">{h.label}</span>
                      <div className="streak-nums">
                        <div className="streak-num-box">
                          <div className="streak-num" style={{ color: h.color }}>{streak}</div>
                          <div className="streak-num-label">NOW</div>
                        </div>
                        <div className="streak-num-box">
                          <div className="streak-num muted">{longest}</div>
                          <div className="streak-num-label">BEST</div>
                        </div>
                      </div>
                    </div>
                    <div className="streak-bar-bg">
                      <div
                        className="streak-bar-fill"
                        style={{ width: `${pct}%`, background: h.color }}
                      />
                    </div>
                    <div className="milestones">
                      {milestones.map((m) => (
                        <div
                          key={m}
                          className={`milestone ${streak >= m ? "achieved" : ""}`}
                          style={
                            streak >= m
                              ? { background: `${h.color}20`, color: h.color, borderColor: `${h.color}40` }
                              : {}
                          }
                        >
                          {m}d {streak >= m ? "✓" : ""}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="perfect-streak-box">
              <div className="section-label">ALL-HABIT PERFECT STREAK</div>
              <div className="perfect-streak-num">
                <span className="perfect-streak-val">{getPerfectStreak()}</span>
                <span className="perfect-streak-sub">consecutive perfect days</span>
              </div>
            </div>
          </div>
        )}

        {/* HISTORY */}
        {activeView === "history" && (
          <div className="fade-up">
            <div className="section-label" style={{ marginBottom: 16 }}>
              LAST 30 DAYS OVERVIEW
            </div>
            {HABITS.map((h) => (
              <div key={h.id} className="history-habit">
                <div className="history-header">
                  <span style={{ fontSize: 16 }}>{h.icon}</span>
                  <span className="history-label" style={{ color: h.color }}>{h.label}</span>
                  <span className="history-count">
                    {last30.filter((d) => data[d]?.[h.id]).length}/30 days
                  </span>
                </div>
                <div className="dots-grid">
                  {last30.map((d) => {
                    const done = !!data[d]?.[h.id];
                    const isToday = d === todayKey;
                    return (
                      <div
                        key={d}
                        title={formatDate(d)}
                        className="dot"
                        style={{
                          background: done ? h.color : "#111120",
                          border: isToday ? `2px solid ${h.color}80` : "2px solid transparent",
                          opacity: done ? 1 : 0.4,
                          boxShadow: done && isToday ? `0 0 8px ${h.color}60` : "none",
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="history-habit">
              <div className="history-header">
                <span className="history-label" style={{ color: "#a78bfa" }}>Daily Completion Rate</span>
              </div>
              <div className="dots-grid">
                {last30.map((d) => {
                  const count = HABITS.filter((h) => data[d]?.[h.id]).length;
                  const colors = ["#0d0d1a", "#1e1e3a", "#6366f1", "#818cf8", "#a5f3fc"];
                  return (
                    <div
                      key={d}
                      title={`${formatDate(d)}: ${count}/4`}
                      className="dot"
                      style={{
                        background: colors[count],
                        border: d === todayKey ? "2px solid #a78bfa" : "2px solid transparent",
                      }}
                    />
                  );
                })}
              </div>
              <div className="legend">
                <span className="legend-label">LESS</span>
                {["#0d0d1a", "#1e1e3a", "#6366f1", "#818cf8", "#a5f3fc"].map((c, i) => (
                  <div key={i} className="legend-dot" style={{ background: c }} />
                ))}
                <span className="legend-label">MORE</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
