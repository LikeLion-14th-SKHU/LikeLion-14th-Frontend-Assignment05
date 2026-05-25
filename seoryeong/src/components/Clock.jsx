import { useState, useEffect } from "react";

export default function Clock() {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString());
    };
    updateClock();
    const intervalId = setInterval(updateClock, 1000);

    return () => {
      console.log("[Clock] cleanup: clearInterval 실행");
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="bg-purple-50 rounded p-6 relative">

      <h2 className="font-ck text-lg font-bold">🕒 현재 시각</h2>

      <p className="font-ck text-sm">
        1초마다 시간이 업데이트됩니다
      </p>

      <p className="font-ck text-4xl text-purple-700 mt-4">
        {timeString}
      </p>
    </div>
  );
}