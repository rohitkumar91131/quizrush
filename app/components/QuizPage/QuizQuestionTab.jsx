"use client";
import { useEffect, useState } from "react";
import { Timer, CheckCircle, XCircle, ChevronRight, ChevronLeft } from "lucide-react";

// Initial data mein 'timeLeft' add kar diya hai (initially same as timeLimit)
const initialQuestionsData = [
  {
    id: 1,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    timeLimit: 10,
    timeLeft: 10, // Added timeLeft
    explanation: "Mars is often called the 'Red Planet' because of its reddish appearance.",
  },
  {
    id: 2,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    correctAnswer: 2,
    timeLimit: 20,
    timeLeft: 20, // Added timeLeft
    explanation: "Paris is the capital and most populous city of France.",
  },
  {
    id: 3,
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    correctAnswer: 1,
    timeLimit: 45,
    timeLeft: 45, // Added timeLeft
    explanation: "William Shakespeare wrote Hamlet in the early 17th century.",
  },
];

function QuizQuestionTab() {
  // Ab hum poore data ko state mein rakh rahe hain taaki 'timeLeft' update ho sake
  const [questions, setQuestions] = useState(initialQuestionsData);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  // History mein sirf selection aur submission status rakhenge
  const [history, setHistory] = useState({});
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  // Jab question change ho, uska state restore karo
  useEffect(() => {
    const savedState = history[currentQuestionIndex];
    if (savedState) {
      setSelected(savedState.selected);
      setSubmitted(savedState.submitted);
    } else {
      setSelected(null);
      setSubmitted(false);
    }
  }, [currentQuestionIndex]);

  // Timer Logic: Ab seedha 'questions' state ko update karega
  useEffect(() => {
    if (submitted) return;
    
    // Agar time khatam ho gaya
    if (currentQuestion.timeLeft === 0) {
      handleSubmit(true);
      return;
    }

    const timer = setInterval(() => {
        setQuestions(prevQuestions => {
            // Sirf current question ka timeLeft update karna hai
            return prevQuestions.map((q, index) => {
                if (index === currentQuestionIndex) {
                    // Time negative na jaye
                    const newTime = q.timeLeft > 0 ? q.timeLeft - 1 : 0;
                    return { ...q, timeLeft: newTime };
                }
                return q;
            });
        });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, submitted, currentQuestion.timeLeft]); 
  // Dependency mein 'currentQuestion.timeLeft' zaroori hai taaki 0 hone par submit ho sake

  const handleSubmit = (auto = false) => {
    setSubmitted(true);
    setHistory((prev) => ({
      ...prev,
      [currentQuestionIndex]: {
        selected: selected,
        submitted: true,
        // TimeLeft ab 'questions' state mein hi stored hai, alag se save karne ki zaroorat nahi
      },
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleOptionSelect = (index) => {
    if (!submitted) {
      setSelected(index);
      // Selection temporary state mein
      setHistory((prev) => ({
        ...prev,
        [currentQuestionIndex]: {
          selected: index,
          submitted: false,
        },
      }));
    }
  };

  // Progress calculations directly from currentQuestion object
  const maxTime = currentQuestion.timeLimit;
  const currentTime = currentQuestion.timeLeft; // Using the state value
  const progress = (currentTime / maxTime) * 100;
  
  const timerColor = currentTime > 10 ? "bg-green-500" : currentTime > 5 ? "bg-yellow-500" : "bg-red-500";
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full h-full flex flex-col bg-white/60 backdrop-blur-xl border border-white/60 shadow-xl shadow-purple-500/5 rounded-3xl overflow-hidden relative">
      
      <div className="shrink-0">
        {/* Timer Bar */}
        <div className="w-full h-1.5 bg-gray-200">
            <div 
                className={`h-full transition-all duration-1000 ease-linear ${timerColor}`} 
                style={{ width: `${progress}%` }}
            ></div>
        </div>

        <div className="px-6 pt-6 pb-2 flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Question {currentQuestionIndex + 1}/{questions.length}</span>
              <div className="w-20 h-1 bg-gray-200 rounded-full mt-1">
                 <div className="h-full bg-purple-600 rounded-full transition-all" style={{ width: `${progressPercentage}%` }}></div>
              </div>
            </div>
            
            <div className={`flex items-center gap-2 font-medium px-3 py-1 rounded-full ${currentTime < 5 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600'}`}>
                <Timer size={16} />
                <span>{currentTime}s</span>
            </div>
        </div>
      </div>


      <div className="flex-1 overflow-y-auto px-6 py-2 custom-scrollbar">
        
        <h2 className="text-xl md:text-3xl font-bold text-gray-800 leading-tight mb-6 mt-2">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-3 w-full mb-6">
          {currentQuestion.options.map((opt, i) => {
            const isCorrect = i === currentQuestion.correctAnswer;
            const isSelected = i === selected;
            
            let containerClass = "relative group w-full py-4 px-6 text-left border-2 rounded-2xl transition-all duration-200 ";
            let textClass = "font-semibold text-base md:text-lg ";
            let icon = null;

            if (submitted) {
                if (isCorrect) {
                    containerClass += "border-green-500 bg-green-50 text-green-700 shadow-sm";
                    icon = <CheckCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />;
                } else if (isSelected && !isCorrect) {
                    containerClass += "border-red-500 bg-red-50 text-red-700 opacity-80";
                    icon = <XCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500" size={20} />;
                } else {
                    containerClass += "border-gray-100 bg-gray-50/50 text-gray-400 opacity-50";
                }
            } else {
                if (isSelected) {
                    containerClass += "border-purple-600 bg-purple-50 text-purple-800 shadow-md transform scale-[1.01]";
                } else {
                    containerClass += "border-transparent bg-white hover:border-purple-200 hover:bg-purple-50/30 text-gray-700 shadow-sm";
                }
            }

            return (
              <button
                key={i}
                onClick={() => handleOptionSelect(i)}
                className={containerClass}
                disabled={submitted}
              >
                <span className={textClass}>{opt}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {submitted && (
             <div className="w-full bg-blue-50 border border-blue-100 p-4 rounded-xl animate-in fade-in slide-in-from-bottom-2 mb-4">
                <p className="text-sm text-blue-800">
                    <span className="font-bold block mb-1">Explanation:</span> 
                    {currentQuestion.explanation}
                </p>
            </div>
        )}
      </div>

      <div className="shrink-0 p-4 bg-white/40 backdrop-blur-md border-t border-white/50 z-10">
        
        {!submitted && (
             <button
                onClick={() => handleSubmit()}
                disabled={selected === null}
                className="w-full mb-3 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 transform hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Submit Answer
            </button>
        )}

        <div className="flex justify-between items-center">
            <button 
                onClick={handlePrev} 
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-purple-600 disabled:opacity-30 disabled:hover:text-gray-600 transition-colors px-3 py-2 hover:bg-white/50 rounded-lg"
            >
                <ChevronLeft size={20} /> Prev
            </button>

            <button 
                onClick={handleNext} 
                disabled={currentQuestionIndex === questions.length - 1}
                className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-purple-600 disabled:opacity-30 disabled:hover:text-gray-600 transition-colors px-3 py-2 hover:bg-white/50 rounded-lg"
            >
                Next <ChevronRight size={20} />
            </button>
        </div>
      </div>

    </div>
  );
}

export default QuizQuestionTab;