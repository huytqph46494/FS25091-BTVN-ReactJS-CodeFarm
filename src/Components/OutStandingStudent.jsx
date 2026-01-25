import React from "react";

function OutStandingStudent({ student }) {
  return (
    <div style={{ padding: 16, border: "2px solid green", marginBottom: 20 }}>
      <h2>Sinh viên tiêu biểu</h2>
      <p>
        <strong>{student.fullName}</strong>
      </p>
      <p>Chuyên ngành: {student.major}</p>
      <p>Điểm trung bình: {student.score}</p>
    </div>
  );
}

export default OutStandingStudent;
