// SessionCard.jsx
import React from "react";

export default function SessionCard({ session, saved, onAdd, onRemove }) {
  const dot = "\u2022";

  function handleClick() {
    if (saved) {
      onRemove?.(session.id);
    } else {
      onAdd?.(session);
    }
  }

  return (
    <div style={styles.card}>
      <div style={styles.titleRow}>
        <h3 style={{ margin: 0 }}>{session.title}</h3>
        <button
          onClick={handleClick}
          style={saved ? styles.btnSaved : styles.btn}
          aria-label={saved ? `Remove ${session.title} from schedule` : `Add ${session.title} to schedule`}
        >
          {saved ? "\u2713 Added" : "+ Add to Schedule"}
        </button>
      </div>

      <div style={styles.meta}>
        <span>{session.start} - {session.end}</span>
        <span>{dot}</span>
        <span>{session.track}</span>
        <span>{dot}</span>
        <span>{session.location}</span>
      </div>

      {session.speaker && <p style={{ marginTop: 8 }}>Speaker: {session.speaker}</p>}
    </div>
  );
}

const styles = {
  card: { padding: 16, border: "1px solid #ddd", borderRadius: 12, marginBottom: 12 },
  titleRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 },
  meta: { display: "flex", gap: 8, flexWrap: "wrap", opacity: 0.75, marginTop: 6 },
  btn: {
    padding: "8px 12px",
    borderRadius: 999,
    border: "1px solid #111",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
  },
  btnSaved: {
    padding: "8px 12px",
    borderRadius: 999,
    border: "1px solid #111",
    background: "#fff",
    color: "#111",
    cursor: "pointer",
  },
};
