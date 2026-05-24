import { useState } from 'react'
import { useFormState } from 'react-dom';
import Timer from './components/Timer';
import Clock from './components/Clock';

export default function App() {

  const [activeTab, setActiveTab] = useState('시계');

  return (
    <div className='min-h-screen flex justify-center bg-gradient-to-br from-gray-300 to-blue-100'>
      {/* 사이즈, 색상, 디스플레이 */}
      <div className='p-5 mt-5 flex flex-col items-center gap-4 font-nsr'>
        {/* 웹 폰트 */}
        <p className='text-blue-700 text-sm'>useEffect 타이머 예제</p>
        <h1 className='font-bold text-2xl'>실시간 시계 & 카운트다운 타이머</h1>
        {/* 폰트 사이즈, 굵기 */}
        <p className='text-sm'>컴포넌트 마운트, 언마운트, cleanup 동작을 확인할 수 있는 예제입니다.</p>
        <div className=' mt-4 w-52 h-14 rounded-2xl flex items-center justify-center bg-white shadow-lg shadow-blue-200'>
          {/* 둥근 테두리, 그림자 */}
          {['시계', '타이머'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm w-24 h-10 p-2 rounded-xl hover:underline ${activeTab === tab
                // 폰트 스타일, 상태변화
                ? "text-white bg-blue-600"
                : "text-black"
                }`}
            >
              {tab.toUpperCase()} 보기
            </button>
          ))}
        </div>
        <div className='text-sm bg-white p-2.5 rounded-2xl shadow-lg shadow-blue-200'>
          현재 보기: <span className='text-blue-700 font-bold'>{activeTab}</span>
        </div>
        <div className='shadow-lg shadow-blue-200'>
          {activeTab === '시계' && (
            <Clock />
          )}
          {activeTab === '타이머' && (
            <Timer />
          )}
        </div>
      </div>
    </div >
  );
}