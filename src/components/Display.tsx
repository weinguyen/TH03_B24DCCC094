type DisplayProps = {
  value: number;
};

function Display({ value }: DisplayProps) {
  return (
    <p style={{ fontSize: "18px" }}>Số đang đếm: {value}</p>
  );
}

export default Display;
