"use client"
import { createContext, useContext, useState } from "react";

const QuizUIContext = createContext();

export const QuizUIProvider = ({ children }) => {
  const [isQuizFormOpen, setIsQuizFormOpen] = useState(false);

  const toggleQuizForm = () => setIsQuizFormOpen((prev) => !prev);
  const closeQuizForm = () => setIsQuizFormOpen(false);

  return (
    <QuizUIContext.Provider value={{ isQuizFormOpen, toggleQuizForm, closeQuizForm }}>
      {children}
    </QuizUIContext.Provider>
  );
};

export const useQuizUI = () => useContext(QuizUIContext);