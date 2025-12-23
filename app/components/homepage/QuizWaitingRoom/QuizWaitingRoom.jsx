import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiClock, FiTarget, FiUsers, FiArrowLeft, FiCheck } from 'react-icons/fi';

const QuizWaitingRoom = ({ quizTitle = "React.js Mastery", onBack, onStart }) => {
  const [nickname, setNickname] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Dummy Avatars (In real app, fetch from asset folder or API)
  const avatars = [
    "👨‍💻", "👩‍🚀", "🦸‍♂️", "🥷", "🧙‍♀️", "🧛‍♂️", "🤖", "🦁"
  ];

  // Dummy Rules
  const rules = [
    { icon: <FiClock />, text: "15 Seconds per question" },
    { icon: <FiTarget />, text: "No negative marking" },
    { icon: <FiUsers />, text: "Top 3 get a badge" },
  ];

  // Dummy Live Participants
  const participants = [
    { name: "Alex_Dev", avatar: "👨‍💻" },
    { name: "CodeMaster", avatar: "🥷" },
    { name: "Sarah.js", avatar: "👩‍🚀" },
    { name: "BugHunter", avatar: "🤖" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      
      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100"
      >
        
        {/* --- LEFT SIDE: User Setup --- */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between bg-white relative">
          <button onClick={onBack} className="absolute top-6 left-6 text-gray-400 hover:text-gray-600 transition">
            <FiArrowLeft size={24} />
          </button>

          <div className="mt-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-1">Join Quiz</h1>
            <p className="text-indigo-600 font-medium mb-8">{quizTitle}</p>

            {/* Avatar Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">Choose Avatar</label>
              <div className="grid grid-cols-4 gap-3">
                {avatars.map((avatar, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedAvatar(index)}
                    className={`text-3xl p-3 rounded-2xl border-2 transition-all ${
                      selectedAvatar === index 
                        ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    {avatar}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Nickname Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">Nickname</label>
              <div className="relative">
                <FiUser className="absolute top-3.5 left-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Enter your cool name..." 
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all font-medium text-gray-700"
                />
              </div>
            </div>
          </div>

          {/* Action Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!nickname}
            onClick={() => setIsReady(true)}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
              !nickname 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : isReady
                  ? 'bg-green-500 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
            }`}
          >
            {isReady ? (
              <>
                <FiCheck size={24} /> Waiting for Host...
              </>
            ) : "I'm Ready to Play"}
          </motion.button>
        </div>

        {/* --- RIGHT SIDE: Info & Social --- */}
        <div className="w-full md:w-1/2 bg-gray-50 p-8 border-l border-gray-100">
          
          {/* Rules Section */}
          <div className="mb-8">
            <h3 className="text-gray-800 font-bold text-lg mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">⚡</span>
              Quick Rules
            </h3>
            <div className="space-y-3">
              {rules.map((rule, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                  <span className="text-indigo-500">{rule.icon}</span>
                  <span className="text-gray-600 font-medium text-sm">{rule.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Participants Section */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-800 font-bold text-lg flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">👥</span>
                Players ({participants.length + (isReady ? 1 : 0)})
              </h3>
              <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full animate-pulse">● Live</span>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 max-h-64 overflow-y-auto custom-scrollbar">
              {/* Current User (Show only if Ready) */}
              {isReady && (
                 <motion.div 
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="flex items-center gap-3 p-2 rounded-lg bg-indigo-50 border border-indigo-100 mb-2"
                 >
                   <span className="text-2xl">{avatars[selectedAvatar]}</span>
                   <div className="flex flex-col">
                     <span className="font-bold text-gray-800 text-sm">{nickname} (You)</span>
                     <span className="text-[10px] text-indigo-600 font-bold uppercase">Ready</span>
                   </div>
                 </motion.div>
              )}

              {/* Other Users */}
              {participants.map((p, i) => (
                <div key={i} className="flex items-center gap-3 p-2 border-b border-gray-50 last:border-0">
                  <span className="text-2xl grayscale opacity-70">{p.avatar}</span>
                  <span className="font-medium text-gray-500 text-sm">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default QuizWaitingRoom;