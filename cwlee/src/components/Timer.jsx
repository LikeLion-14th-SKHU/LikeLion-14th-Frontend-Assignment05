import { useState, useEffect } from "react";
import { FaBomb } from "react-icons/fa6";

export default function Timer() {

    const [sec, setSec] = useState(10);

    useEffect(() => {
        const timerId = setInterval(() => {
            setSec((prev) => {
                if (prev <= 1) {
                    clearInterval(timerId);
                    console.log('타이머 끝남');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            clearInterval(timerId);
            console.log('타이머 정리됨');
        }

    }, []);

    return (
        <div className="w-80 p-6 bg-white rounded-2xl">
            <div className="flex gap-2">
                <div className="w-10 h-10 bg-red-300 rounded-xl flex items-center justify-center">
                    <FaBomb className="text-white" />
                </div>
                <div>
                    <h1 className="text-base font-bold">카운트다운</h1>
                    <p className="text-sm text-gray-500">10초부터 0초까지 감소합니다</p>
                </div>
            </div>
            <div className="mt-4 h-14 bg-cyan-50 text-blue-700 flex items-center justify-center text-xl font-bold rounded-xl">
                <p>{sec === 0 ? '💥시간 종료!' : `${sec}초 남음`}</p>
            </div>
        </div>
    );
}