// App.jsx
import React from "react";
import SessionCard from "./SessionCard";
import MySchedule from "./MySchedule";
import { addToSchedule, getSchedule, removeFromSchedule } from "./ScheduleStore";

const SESSIONS = [
  { id: "s1", title: "Intro to LLMs", speaker: "Alex Kim", start: "10:00 AM", end: "10:45 AM", track: "AI Foundations", location: "WCB 105", startMinutes: 600 },
  { id: "s2", title: "AI Startups Panel", speaker: "Panel", start: "11:00 AM", end: "11:45 AM", track: "Innovation", location: "SB 120", startMinutes: 660 },
  { id: "s3", title: "Leadership in Tech", speaker: "Jordan Lee", start: "12:00 PM", end: "12:45 PM", track: "Level Up", location: "Town Square", startMinutes: 720 },
];

export default function App() {
  const [view, setView] = React.useState("sessions");
  const [schedule, setSchedule] = React.useState(() => getSchedule());
  const savedIds = React.useMemo(() => new Set(schedule.map((s) => s.id)), [schedule]);

  function handleAdd(session) {
    const updated = addToSchedule(session);
    setSchedule(updated);
  }

  function handleRemove(sessionId) {
    const updated = removeFromSchedule(sessionId);
    setSchedule(updated);
  }

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", padding: 16 }}>
      {view === "sessions" ? (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1 style={{ margin: 0 }}>Sessions</h1>
            <button onClick={() => setView("mySchedule")} style={topBtn}>
              View My Schedule ({schedule.length})
            </button>
          </div>

          <div style={{ marginTop: 16 }}>
            {SESSIONS.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                saved={savedIds.has(session.id)}
                onAdd={handleAdd}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </>
      ) : (
        <MySchedule
          items={schedule}
          onBack={() => setView("sessions")}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
}

const topBtn = {
  padding: "10px 14px",
  borderRadius: 12,
  border: "1px solid #111",
  background: "#111",
  color: "#fff",
  cursor: "pointer",
};
