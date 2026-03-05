// MySchedule.jsx
import React from "react";

export default function MySchedule({ items, onBack, onRemove }) {
  const dot = "\u2022";

  const sorted = [...items].sort((a, b) => (a.startMinutes ?? 0) - (b.startMinutes ?? 0));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>My Schedule</h2>
        <button onClick={onBack} style={linkBtn}>{"<- Back"}</button>
      </div>

      {sorted.length === 0 ? (
        <p style={{ marginTop: 12 }}>No sessions saved yet. Go add a few!</p>
      ) : (
        <div style={{ marginTop: 12 }}>
          {sorted.map((s) => (
            <div key={s.id} style={row}>
              <div>
                <div style={{ fontWeight: 700 }}>{s.title}</div>
                <div style={{ opacity: 0.75 }}>
                  {s.start} - {s.end} {dot} {s.track} {dot} {s.location}
                </div>
              </div>
              <button onClick={() => onRemove?.(s.id)} style={dangerBtn}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const row = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
  padding: 12,
  border: "1px solid #eee",
  borderRadius: 12,
  marginBottom: 10,
};

const dangerBtn = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #c00",
  background: "#fff",
  color: "#c00",
  cursor: "pointer",
};

const linkBtn = {
  padding: "8px 12px",
  borderRadius: 999,
  border: "1px solid #595959",
  background: "#1f1f1f",
  color: "#f5f5f5",
  fontWeight: 600,
  cursor: "pointer",
};
