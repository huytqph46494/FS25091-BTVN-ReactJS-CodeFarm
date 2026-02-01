function MoodDisplay({ mood }) {
  return (
    <h1 style={{ fontSize: "32px" }}>
      Bạn đang cảm thấy: {mood.name} {mood.icon}
    </h1>
  );
}

export default MoodDisplay;
