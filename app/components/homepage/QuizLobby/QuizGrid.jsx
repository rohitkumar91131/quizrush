import React, { useContext } from 'react';
import { QuizContext } from '@/app/context/QuizContext';
import QuizCard from './QuizCard';

const QuizGrid = () => {
  const { currentQuizzes } = useContext(QuizContext);

  if (currentQuizzes.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
        <p className="text-gray-500 text-lg">No quizzes found matching your criteria.</p>
        <button onClick={() => window.location.reload()} className="mt-4 text-indigo-600 font-medium hover:underline">Clear Filters</button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {currentQuizzes.map((quiz, index) => (
        <QuizCard key={quiz.id || index} quiz={quiz} />
      ))}
    </div>
  );
};

export default QuizGrid;