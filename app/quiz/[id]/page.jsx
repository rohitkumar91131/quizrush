"use client";
import React, { useEffect, useState } from "react";
import QuizLeaderBoard from "@/app/components/QuizPage/QuizLeaderBoard";
import QuizQuestionTab from "@/app/components/QuizPage/QuizQuestionTab";
import QuizScore from "@/app/components/QuizPage/QuizScore";
import { useSocket } from "@/app/context/SocketContext";
import { Zap, Trophy, BarChart3 } from "lucide-react";

function QuizPage() {
  const { socket } = useSocket();
  const [activeTab, setActiveTab] = useState("quiz");

  useEffect(() => {
    if (socket && !socket.connected) {
      socket.connect();
    }
    return () => {
      if (socket && socket.connected) {
        socket.disconnect();
      }
    };
  }, [socket]);

  return (
    // CHANGE 1: Grid Layout for Mobile (90% - 10%) | Desktop: Block (Normal)
    <div className="relative h-[100dvh] w-full bg-slate-50 overflow-hidden font-sans text-slate-800 grid grid-rows-[90%_10%] lg:block">
      
      {/* --- Background Blobs (Absolute - Grid se effect nahi honge) --- */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-300/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob opacity-70 pointer-events-none"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-cyan-300/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000 opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-300/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000 opacity-70 pointer-events-none"></div>

      {/* --- ROW 1 (90% Height): Main Content --- */}
      <div className="relative z-10 w-full h-full px-4 lg:px-10 lg:py-10 lg:h-screen">
        
        {/* Grid Container for Components */}
        <div className="w-full h-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 pt-4 lg:pt-0">
          
          {/* Desktop pe sab dikhenge, Mobile pe sirf Active Tab dikhega */}
          <div className={`${activeTab === 'score' ? 'block' : 'hidden'} lg:block lg:col-span-1 h-full`}>
             <QuizScore />
          </div>

          <div className={`${activeTab === 'quiz' ? 'block' : 'hidden'} lg:block lg:col-span-2 h-full`}>
             <QuizQuestionTab />
          </div>

          <div className={`${activeTab === 'leaderboard' ? 'block' : 'hidden'} lg:block lg:col-span-1 h-full`}>
             <QuizLeaderBoard />
          </div>
        </div>
      </div>

      {/* --- ROW 2 (10% Height): Mobile Bottom Navigation --- */}
      {/* 'fixed' hata diya, ab ye grid cell me rahega */}
      <div className="relative z-20 w-full h-full flex items-center justify-center lg:hidden bg-white/50 backdrop-blur-md border-t border-white/40 shadow-inner">
        
        <div className="flex items-center gap-10">
            <button 
                onClick={() => setActiveTab('score')}
                className={`p-2 rounded-full transition-all flex flex-col items-center gap-1 ${activeTab === 'score' ? 'text-purple-600' : 'text-gray-400'}`}
            >
                <div className={`p-2 rounded-full ${activeTab === 'score' ? 'bg-purple-100' : ''}`}>
                    <BarChart3 size={24} />
                </div>
                {/* Optional Text Label */}
                {/* <span className="text-[10px] font-medium">Score</span> */}
            </button>

            <button 
                onClick={() => setActiveTab('quiz')}
                className={`p-2 -mt-8 rounded-full shadow-xl border-4 border-slate-50 transition-all ${activeTab === 'quiz' ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white scale-110' : 'bg-white text-gray-400'}`}
            >
                <Zap size={32} fill={activeTab === 'quiz' ? "currentColor" : "none"} />
            </button>

            <button 
                onClick={() => setActiveTab('leaderboard')}
                className={`p-2 rounded-full transition-all flex flex-col items-center gap-1 ${activeTab === 'leaderboard' ? 'text-purple-600' : 'text-gray-400'}`}
            >
                <div className={`p-2 rounded-full ${activeTab === 'leaderboard' ? 'bg-purple-100' : ''}`}>
                    <Trophy size={24} />
                </div>
            </button>
        </div>
      </div>

    </div>
  );
}

export default QuizPage;