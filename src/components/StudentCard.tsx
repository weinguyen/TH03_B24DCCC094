import { useState } from "react";

type StudentCardProps = {
  name: string;
  age: number;
  className: string;
};

function StudentCard({ name, age, className }: StudentCardProps) {
  const [showDetail, setShowDetail] = useState(true);

  return (
    <div style={{ border: "1px solid #eee", borderRadius: "10px", padding: "18px", marginBottom: "18px", background: "#fff" }}>
      <h3 style={{ margin: 0 }}>{name}</h3>
      <button
        onClick={() => setShowDetail(!showDetail)}
        style={{ margin: "10px 0", padding: "6px 18px", borderRadius: "6px", border: "1px solid #bbb", background: "#f7f7f7", cursor: "pointer" }}
      >
        {showDetail ? "Ẩn chi tiết" : "Hiện chi tiết"}
      </button>
      {showDetail && (
        <div>
          <span>Tuổi: {age} - Lớp: {className}</span>
        </div>
      )}
    </div>
  );
}

export default StudentCard;
