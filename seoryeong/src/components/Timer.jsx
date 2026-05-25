import { useState, useEffect } from "react";

export default function Timer() {
  const [remaining, setRemaining] = useState(10);

 useEffect(() => {
  const intervalId = setInterval(() => {
    setRemaining((prev) => {
      if (prev <= 1) {
        clearInterval(intervalId);
        return 0;
      }

      return prev - 1;
    });
  }, 1000);

  return () => {
    console.log("[Timer] cleanup: clearInterval 실행");
    clearInterval(intervalId);
  };
}, []);

  return (
    <div className="bg-purple-50 rounded p-6">
      <h2 className="font-ck text-lg font-bold">💣 카운트다운</h2>

      <p className="font-ck text-sm mt-1">
        10초부터 0초까지 감소합니다
      </p>

      {remaining > 0 ? (
        <p className="font-ck text-4xl text-purple-700 mt-4">
          {remaining}초
        </p>
      ) : (
        <p className="font-ck text-3xl">
          💥 시간 종료!
        </p>
      )}
    </div>
  );
}