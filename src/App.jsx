import React from "react";
import OutStandingStudent from "./Components/OutStandingStudent";
import StudentList from "./Components/StudentList";
// import { students } from "./data";
import GuessingGame from "./Components/GuessingGame";
import DiceGame from "./Components/DiceGame";
function App() {
  // const topStudent = students.reduce((max, sv) =>
  //   sv.score > max.score ? sv : max,
  // );git
  return (
    <div style={{ maxWidth: 900, margin: "auto", fontFamily: "Arial" }}>
      {/* <h1>Quản lý sinh viên</h1>
      <OutStandingStudent student={topStudent} />
      <StudentList students={students} /> */}
      <div>
        Bài 1 <GuessingGame />
      </div>
      <div>
        Bài 2 <DiceGame />
      </div>
    </div>
  );
}

export default App;
