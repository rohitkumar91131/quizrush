"use client";
import { useState } from "react";
import { Trophy, Medal } from "lucide-react";

function QuizLeaderBoard() {
  const [allParticipants] = useState([
    { username: "Rohit", profilePhoto: "https://i.pravatar.cc/150?u=1", score: 1200, rank: 1 },
    { username: "Anita", profilePhoto: "https://i.pravatar.cc/150?u=2", score: 950, rank: 2 },
    { username: "Vikram", profilePhoto: "https://i.pravatar.cc/150?u=3", score: 700, rank: 3 },
    { username: "Sonia", profilePhoto: "https://i.pravatar.cc/150?u=4", score: 650, rank: 4 },
    { username: "Rahul", profilePhoto: "https://i.pravatar.cc/150?u=5", score: 600, rank: 5 },
  ]);

  return (
    <div className="w-full h-full flex flex-col bg-white/60 backdrop-blur-xl border border-white/60 shadow-xl shadow-blue-500/5 rounded-3xl overflow-hidden p-6">
      
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
            <Trophy size={20} />
        </div>
        <h2 className="text-lg font-bold text-gray-800">Leaderboard</h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {allParticipants.map((p, i) => {
          let rankIcon;
          let rankClass = "font-bold text-sm ";
          
          if (p.rank === 1) {
            rankIcon = <Trophy size={16} className="text-yellow-500" />;
            rankClass += "text-yellow-600 bg-yellow-100 px-2 py-1 rounded";
          } else if (p.rank === 2) {
            rankIcon = <Medal size={16} className="text-gray-400" />;
            rankClass += "text-gray-600 bg-gray-100 px-2 py-1 rounded";
          } else if (p.rank === 3) {
            rankIcon = <Medal size={16} className="text-orange-400" />;
            rankClass += "text-orange-600 bg-orange-100 px-2 py-1 rounded";
          } else {
            rankIcon = <span className="text-gray-400 w-4 text-center">{p.rank}</span>;
            rankClass += "text-gray-500";
          }

          return (
            <div
              key={i}
              className="flex items-center justify-between p-3 bg-white/80 hover:bg-white border border-transparent hover:border-purple-100 rounded-xl transition-all shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                    <img
                    src={p.profilePhoto}
                    alt={p.username}
                    className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    {p.rank <= 3 && (
                        <div className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                            {rankIcon}
                        </div>
                    )}
                </div>
                <div>
                    <p className="font-semibold text-gray-800 text-sm">{p.username}</p>
                    <p className="text-xs text-gray-400">Rank #{p.rank}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="block font-bold text-purple-600">{p.score}</span>
                <span className="text-[10px] text-gray-400 uppercase font-medium">pts</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QuizLeaderBoard;