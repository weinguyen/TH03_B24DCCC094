import { useEffect, useState } from "react";

type TimeDisplayProps = {
  time: Date;
};

function TimeDisplay({ time }: TimeDisplayProps) {
  return (
    <div style={{ fontSize: "2.2rem", fontWeight: "bold", marginTop: "32px" }}>
      {time.toLocaleTimeString()}
    </div>
  );
}

function Clock() {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return <TimeDisplay time={now} />;
}

export default Clock;
