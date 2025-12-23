import React, { useContext } from 'react';
import { QuizContext } from '@/app/context/QuizContext';
import Select from 'react-select'; 
import { motion } from 'framer-motion';
import { FiSearch, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ControlPanel = () => {
  const { 
    searchQuery, handleSearch, 
    selectedTopic, handleTopicChange, uniqueTopics,
    currentPage, totalPages, nextPage, prevPage, totalCount
  } = useContext(QuizContext);

  const options = uniqueTopics.map(topic => ({ value: topic, label: topic }));

  const onSelectChange = (selectedOption) => {
    handleTopicChange({ target: { value: selectedOption.value } });
  };

  // Styles Updated to match QuizCard aesthetics
  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: 'white',
      borderColor: state.isFocused ? '#4f46e5' : '#f3f4f6', // Indigo or Gray-100
      borderRadius: '1rem', // Match rounded-xl/2xl
      padding: '4px',
      boxShadow: 'none',
      borderWidth: '1px',
      '&:hover': { borderColor: '#4f46e5' },
      cursor: 'pointer',
      minWidth: '180px'
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#4f46e5' : state.isFocused ? '#e0e7ff' : 'white',
      color: state.isSelected ? 'white' : '#374151',
      cursor: 'pointer',
      borderRadius: '0.5rem',
      margin: '4px'
    }),
    menu: (provided) => ({
      ...provided,
      borderRadius: '1rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #f3f4f6'
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#374151',
      fontWeight: '600',
    }),
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      // Updated: Removed heavy border, lighter shadow, reduced blur for cleaner look
      className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col lg:flex-row justify-between items-center gap-4 sticky top-4 z-20"
    >
      
      {/* Left Side */}
      <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-72 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search active quizzes..." 
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent focus:bg-white text-gray-700 rounded-2xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 focus:outline-none transition-all duration-300 font-medium placeholder-gray-400"
          />
        </div>

        {/* Dropdown */}
        <div className="w-full sm:w-auto z-30"> 
          <Select 
            value={{ value: selectedTopic, label: selectedTopic }}
            onChange={onSelectChange}
            options={options}
            styles={customStyles}
            isSearchable={false} 
            placeholder="Filter"
            components={{ IndicatorSeparator: () => null }} 
          />
        </div>
      </div>

      {/* Right Side: Pagination */}
      <div className="flex items-center justify-between sm:justify-end w-full lg:w-auto gap-4 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:block">
          Page <span className="text-indigo-600 text-sm">{totalCount > 0 ? currentPage : 0}</span> / {totalPages}
        </span>

        <div className="flex gap-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevPage} 
            disabled={currentPage === 1}
            className={`p-2 rounded-xl transition-all duration-200 flex items-center justify-center
              ${currentPage === 1 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'bg-white text-indigo-600 shadow-sm border border-gray-200 hover:border-indigo-300'}`}
          >
            <FiChevronLeft size={20} />
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextPage} 
            disabled={currentPage === totalPages || totalCount === 0}
            className={`p-2 rounded-xl transition-all duration-200 flex items-center justify-center
              ${currentPage === totalPages || totalCount === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'bg-white text-indigo-600 shadow-sm border border-gray-200 hover:border-indigo-300'}`}
          >
            <FiChevronRight size={20} />
          </motion.button>
        </div>
      </div>

    </motion.div>
  );
};

export default ControlPanel;