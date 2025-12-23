"use client"
import React, { createContext, useState, useMemo } from 'react';
import { generateDummyData } from '../components/homepage/QuizLobby/data';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizzes] = useState(generateDummyData());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; 

  // --- NEW: Active Quiz State (For Waiting Room) ---
  const [activeQuiz, setActiveQuiz] = useState(null); // null means showing Lobby

  // Filter Logic
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter((quiz) => {
      const matchesSearch = quiz.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTopic = selectedTopic === "All" || quiz.type === selectedTopic;
      return matchesSearch && matchesTopic;
    });
  }, [quizzes, searchQuery, selectedTopic]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredQuizzes.length / itemsPerPage);
  const currentQuizzes = filteredQuizzes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handlers
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); 
  };

  const handleTopicChange = (e) => {
    setSelectedTopic(e.target.value);
    setCurrentPage(1); 
  };

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  // --- NEW: Navigation Handlers ---
  const enterQuiz = (quiz) => {
    setActiveQuiz(quiz); // Waiting room open karega
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Top pe scroll kar dega
  };

  const exitQuiz = () => {
    setActiveQuiz(null); // Wapas Lobby me layega
  };

  const uniqueTopics = ["All", ...new Set(quizzes.map((q) => q.type))];

  return (
    <QuizContext.Provider value={{
      currentQuizzes,
      searchQuery,
      handleSearch,
      selectedTopic,
      handleTopicChange,
      uniqueTopics,
      currentPage,
      totalPages,
      nextPage,
      prevPage,
      totalCount: filteredQuizzes.length,
      // New Values exposed
      activeQuiz,
      enterQuiz,
      exitQuiz
    }}>
      {children}
    </QuizContext.Provider>
  );
};