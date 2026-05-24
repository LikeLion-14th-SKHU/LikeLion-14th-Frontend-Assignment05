import { useState, useEffect } from "react";
import { FaClock } from "react-icons/fa";

export default function Clock() {
    const now = new Date();
    const [time, setTime] = useState(now);

    useEffect(() => {
        const clockId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(clockId);
            console.log('시계 정리됨');
        };
    }, []);

    return (
        <div className="w-80 p-6 bg-white rounded-2xl">
            <div className="flex gap-2">
                <div className="w-10 h-10 bg-blue-300 rounded-xl flex items-center justify-center">
                    <FaClock className="text-white" />
                </div>
                <div>
                    <h1 className="text-base font-bold">현재 시각</h1>
                    <p className="text-sm text-gray-500">1초마다 시간이 업데이트됩니다</p>
                </div>
            </div>
            <div className="mt-4 h-14 bg-cyan-50 text-blue-700 flex items-center justify-center text-xl font-bold rounded-xl">
                {time.toLocaleTimeString()}
            </div>
        </div>
    );
}