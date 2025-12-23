import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link'; // 1. Link import karein

const QuizCard = ({ quiz }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden transition-all duration-300"
    >
      {/* Header aur Body same rahega... */}
      <div className="p-5 flex justify-between items-start">
        <span className={`px-3 py-1 text-[10px] font-extrabold uppercase rounded-full tracking-wider 
          ${quiz.status === 'live' ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-gray-100 text-gray-500'}`}>
          {quiz.status === 'live' ? '● LIVE' : 'COMPLETED'}
        </span>
        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
          {quiz.type}
        </span>
      </div>

      <div className="px-5 pb-2 flex-grow">
        <h2 className="text-lg font-bold text-gray-800 mb-2 leading-tight line-clamp-2" title={quiz.name}>
          {quiz.name}
        </h2>
        <div className="flex items-center text-gray-500 text-sm mt-3">
          <span className="font-medium">{quiz.participants} <span className="text-gray-400">/ {quiz.max} joined</span></span>
        </div>
      </div>

      {/* Footer */}
      <div className="p-5 mt-auto border-t border-gray-50">
        {quiz.status === 'live' ? (
          // 2. Yahan Link lagaya hai. Ye naya page open karega.
          <Link href={`/quiz/${quiz.id}`} 
          target="_blank"           
         rel="noopener noreferrer"  
         className="block w-full"
          >
            <button 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-indigo-200 shadow-lg transition-all duration-200 transform active:scale-95"
            >
              Join Room
            </button>
          </Link>
        ) : (
          <button disabled className="w-full bg-gray-100 text-gray-400 font-medium py-2.5 px-4 rounded-xl cursor-not-allowed">
            Session Ended
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default QuizCard;