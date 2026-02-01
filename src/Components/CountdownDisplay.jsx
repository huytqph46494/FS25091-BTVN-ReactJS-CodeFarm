function formatTime(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function CountdownDisplay({ time }) {
  return (
    <h1 style={{ fontSize: "48px", margin: "20px 0" }}>{formatTime(time)}</h1>
  );
}

export default CountdownDisplay;
