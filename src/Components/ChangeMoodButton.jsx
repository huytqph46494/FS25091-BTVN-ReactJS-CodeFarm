function ChangeMoodButton({ onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        padding: "12px 20px",
        fontSize: "16px",
        cursor: "pointer",
        marginTop: "20px",
      }}
    >
      Đổi cảm xúc
    </button>
  );
}

export default ChangeMoodButton;
