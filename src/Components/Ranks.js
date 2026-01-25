export const getRank = (score) => {
  if (score < 3) return { label: "Yếu", color: "red" };
  if (score < 6) return { label: "Trung bình", color: "orange" };
  if (score <= 8) return { label: "Khá", color: "blue" };
  if (score < 9.5) return { label: "Giỏi", color: "green" };
  if (score < 10) return { label: "Xuất sắc", color: "purple" };
  return { label: "Đặc biệt", color: "black" };
};
