import React from 'react';
import ControlPanel from './ControlPanel';
import QuizGrid from './QuizGrid';


const QuizLobby = () => {
  return (
    <div className="min-h-screen  p-6 md:p-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Active Quiz Rooms 🚀
        </h1>

        <>
          <ControlPanel/>
          <QuizGrid />
        </>

      </div>
    </div>
  );
};

export default QuizLobby;