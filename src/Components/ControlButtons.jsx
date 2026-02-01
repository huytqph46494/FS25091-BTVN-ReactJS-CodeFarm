function ControlButtons({ isRunning, isPaused, canStart, onStart, onPause }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button
        onClick={onStart}
        disabled={!canStart}
        style={{ padding: "10px 16px", marginRight: "10px" }}
      >
        {isPaused ? "Tiếp tục" : "Bắt đầu"}
      </button>

      <button
        onClick={onPause}
        disabled={!isRunning}
        style={{ padding: "10px 16px" }}
      >
        Tạm dừng
      </button>
    </div>
  );
}

export default ControlButtons;
