"use client";
import { useState } from "react";
import { History, Clock, CheckCircle2, XCircle } from "lucide-react";

function QuizScore() {
  const [scores] = useState([
    { question: 1, score: 10, timeTaken: "5s", correct: true },
    { question: 2, score: 0, timeTaken: "30s", correct: false },
    { question: 3, score: 8, timeTaken: "12s", correct: true },
    { question: 4, score: 10, timeTaken: "4s", correct: true },
  ]);

  const totalScore = scores.reduce((acc, curr) => acc + curr.score, 0);

  return (
    <div className="w-full h-full flex flex-col bg-white/60 backdrop-blur-xl border border-white/60 shadow-xl shadow-pink-500/5 rounded-3xl overflow-hidden p-6">
      
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
            <History size={20} />
        </div>
        <h2 className="text-lg font-bold text-gray-800">Your Activity</h2>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-5 text-white shadow-lg mb-6">
        <p className="text-blue-100 text-xs font-medium uppercase tracking-wider mb-1">Total Score</p>
        <h3 className="text-3xl font-extrabold">{totalScore} <span className="text-lg font-normal opacity-80">pts</span></h3>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {scores.map((q, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-3 bg-white/80 border border-gray-100 rounded-xl"
          >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${q.correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {q.correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                </div>
                <div>
                    <p className="text-xs font-bold text-gray-400 uppercase">Q {q.question}</p>
                    <p className="font-semibold text-gray-800">{q.score} pts</p>
                </div>
            </div>

            <div className="flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                <Clock size={12} />
                <span className="text-xs font-medium">{q.timeTaken}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuizScore;