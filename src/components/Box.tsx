type BoxProps = {
  color: string;
};

function Box({ color }: BoxProps) {
  return (
    <div
      style={{
        width: "200px",
        height: "100px",
        background: color,
        marginTop: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        color: color === "yellow" ? "#333" : "#fff"
      }}
    >
      Màu nền: {color}
    </div>
  );
}

export default Box;
