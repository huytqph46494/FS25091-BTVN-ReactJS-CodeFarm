import React from "react";
import StudentRow from "./StudentRow";
function StudentList({ students }) {
  return (
    <table border="1" cellPadding="8" width="100%">
      <thead style={{ background: "#eee" }}>
        <tr>
          <th>Mã SV</th>
          <th>Họ và tên</th>
          <th>Giới tính</th>
          <th>Tuổi</th>
          <th>Chuyên ngành</th>
          <th>Điểm TB</th>
          <th>Danh hiệu</th>
        </tr>
      </thead>
      <tbody>
        {students.map((sv) => (
          <StudentRow key={sv.id} student={sv} />
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;
