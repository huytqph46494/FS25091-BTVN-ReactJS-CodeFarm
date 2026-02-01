function TimeInput({ value, onChange, disabled }) {
  return (
    <input
      type="number"
      placeholder="Nhập số giây"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: "10px", fontSize: "16px" }}
    />
  );
}

export default TimeInput;
