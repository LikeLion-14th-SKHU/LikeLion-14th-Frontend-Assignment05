import { useState, useEffect, useRef } from "react";

function Timer() {
  const now = new Date()
  const timeString = now.toLocaleTimeString();

  const [time, setTime] = useState(timeString);
  const [count, setCount] = useState(10);
  const [view, setView] = useState("clock");

  const interval = useRef(null);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      const now = new Date()
      const timeString = now.toLocaleTimeString();

      setTime(timeString);
    }, 1000);

    return () => {
      clearInterval(clockTimer);
    };
  }, []);

useEffect(() => {
  if (view !== "timer") return;

  setCount(10);

  interval.current = setInterval(() => {
    setCount((cnt) => {
      if (cnt <= 1) {
        clearInterval(interval.current);
        return 0;
      }

      return cnt - 1;
    });
  }, 1000);

  return () => {
    clearInterval(interval.current);
  };
}, [view]);

  let content;

  if (view === "clock") {
    content = (
      <div className="gap-4 rounded-2xl bg-white p-6 shadow-2xl w-80 h-40">
        <div className="card">
          <div className="text-2xl items-center">
            ⏰ 현재 시각
          </div>
          <div>
            <p>1초마다 시간이 업데이트됩니다</p>
          </div>
        </div>

        <div className="flex bg-gray-100 rounded-2xl text-3xl text-blue-500 font-bold text-center items-center justify-center w-70 h-15">
            {time}
        </div>
      </div>
    );
  } else {
    content = (
      <div className="gap-4 rounded-2xl bg-white p-6 shadow-2xl w-80 h-40">
        <div className="card-title">
          <div className="text-2xl">⏳ 카운트다운</div>
          <div>
            <p>10초부터 0초까지 감소합니다</p>
          </div>
        </div>

        <div className="flex bg-gray-100 rounded-2xl text-3xl font-bold text-center items-center justify-center w-70 h-15">
          {count === 0 ? "시간 종료!" : `${count}초`}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <h1 className="text-xl text-blue-500">
        Timer
      </h1>


      <h1 className="text-3xl text-bold">
        ✨실시간 시계 & 카운트다운 타이머✨
      </h1>

      <p className="text-xl text-gray-700">
        현재 시간과 카운트다운 타이머를 버튼으로 전환해 확인할 수 있습니다.
      </p>

      <div className="rounded-xl bg-white px-6 py-2">
        <button
          className={
            view === "clock" 
            ? "rounded-xl bg-blue-400 px-3 py-1 text-bold shadow-xl" 
            : "rounded-xl bg-white px-3 py-1 text-gray-700 "}
          onClick={() => setView("clock")}
        >
          시계 보기
        </button>

        <button
          className={
            view === "timer" 
            ? "bg-blue-400 rounded-xl px-3 py-1 text-bold shadow-xl" 
            : " bg-white rounded-xl px-3 py-1 text-gray-700 "}
          onClick={() => setView("timer")}
        >
          타이머 보기
        </button>
      </div>

      <div className="rounded-4xl bg-white px-4">
        현재 보기: <span>{view === "clock" ? "시계" : "카운트다운"}</span>
      </div>

      {content}
    </div>
  );
}

export default Timer;