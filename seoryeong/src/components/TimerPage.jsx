import { useState } from "react";
import Clock from "./Clock";
import Timer from "./Timer";

export default function TimerPage() {
  const [activeTab, setActiveTab] = useState("clock");

  return (
    <div className="min-h-screen bg-purple-100 p-8 flex items-center justify-center">

      <div className="bg-white p-6 rounded shadow-md w-full max-w-2xl">
        
        <h1 className="font-ck text-2xl font-bold mt-2">
          실시간 시계 & 카운트다운 타이머
        </h1>

        <div className="flex mt-6"> 
          <button
            onClick={() => setActiveTab("clock")}
            className={
              activeTab === "clock"
                ? "w-32 py-2 bg-purple-500 text-white rounded"
                : "w-32 py-2 bg-white text-purple-500 rounded border border-purple-300 hover:bg-purple-50"
            }
          >
            시계 보기
          </button>

          <button
            onClick={() => setActiveTab("timer")}
            className={
              activeTab === "timer"
                ? "w-32 py-2 bg-purple-500 text-white rounded"
                : "w-32 py-2 bg-white text-purple-500 rounded border border-purple-300 hover:bg-purple-50"
            }
          >
            타이머 보기
          </button>
        </div>

        <div className="mt-6">
          {activeTab === "clock" && <Clock />}
          {activeTab === "timer" && <Timer />}
        </div>
      </div>
    </div>
  );
}