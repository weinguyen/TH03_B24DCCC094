import { useState } from "react";
import Display from "./components/Display";
import Controls from "./components/Controls";

import Task from "./components/Task";
import Box from "./components/Box";
import StudentCard from "./components/StudentCard";
import Clock from "./components/Clock";
    

function App() {
  const students = [
    { name: "Nguyễn Văn A", age: 20, className: "CNTT1" },
    { name: "Trần Thị B", age: 21, className: "CNTT2" },
    { name: "Lê Văn C", age: 19, className: "CNTT3" },
  ];
  const [count, setCount] = useState<number>(0);
  const [taskInput, setTaskInput] = useState<string>("");
  const [tasks, setTasks] = useState<string[]>([]);
  const [color, setColor] = useState<string>("red");

  const handleIncrease = () => setCount(count + 1);
  const handleDecrease = () => setCount(count - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTaskInput(e.target.value);
  };
  const handleAddTask = () => {
    if (taskInput.trim() !== "") {
      setTasks([...tasks, taskInput.trim()]);
      setTaskInput("");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Bài 1: Ứng dụng Đếm số:</h2>
      <h2>Giá trị hiện tại: {count}</h2>
      {}
      <Display value={count} />
      {}
      <Controls onIncrease={handleIncrease} onDecrease={handleDecrease} />

  <div style={{ marginTop: "40px" }}>
      
        <h2>Bài 2: Danh sách công việc:</h2>
        <input
          type="text"
          value={taskInput}
          onChange={handleInputChange}
          placeholder="Nhập công việc"
          style={{ padding: "4px", fontSize: "14px" }}
        />
        <button onClick={handleAddTask} style={{ marginLeft: "8px", padding: "4px 12px" }}>
          Thêm
        </button>
        <ul style={{ marginTop: "16px", paddingLeft: "20px" }}>
          {tasks.map((task, idx) => (
            <Task key={idx} task={task} />
          ))}
        </ul>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Bài 3: Ứng dụng đổi màu nền:</h2>

        <div style={{ marginTop: "16px" }}>
          {["red", "green", "blue", "yellow"].map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              style={{ marginRight: "12px", padding: "8px 20px", border: "1px solid #888", borderRadius: "4px", background: "#fff", cursor: "pointer" }}
            >
              {c}
            </button>
          ))}
        </div>
        <Box color={color} />
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Bài 4: Thẻ thông tin sinh viên:</h2>
        <div style={{ marginTop: "18px" }}>
          {students.map((student, idx) => (
            <StudentCard
              key={idx}
              name={student.name}
              age={student.age}
              className={student.className}
            />
          ))}
        </div>
      </div>

        <div style={{ marginTop: "40px" }}>
        <h2>Bài 5: Đồng hồ:</h2>
        <Clock />
      </div>
    </div>
  );
}

export default App; 
