type ControlsProps = {
  onIncrease: () => void;
  onDecrease: () => void;
};

function Controls({ onIncrease, onDecrease }: ControlsProps) {
  return (
    <div>
      <button onClick={onDecrease}>-</button>
      <button onClick={onIncrease} style={{ marginLeft: "10px" }}>+</button>
    </div>
  );
}

export default Controls;
