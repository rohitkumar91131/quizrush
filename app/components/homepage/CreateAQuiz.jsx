"use client"

import { useEffect, useState } from "react"
import { Plus, X, User, Users, Sparkles, Bot, ArrowLeft, Zap } from "lucide-react"
import { toast } from "react-hot-toast"
import { useSocket } from "../../context/SocketContext"
import { useQuizUI } from "../../context/QuizUIContext"
import { motion, AnimatePresence } from "framer-motion"

function CreateAQuiz() {
  const { isQuizFormOpen, toggleQuizForm } = useQuizUI();
  
  // States
  const [viewMode, setViewMode] = useState("menu"); // 'menu' | 'manual' | 'sara'
  const [selectedQuizHostType, setSelectedQuizType] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    no_of_questions: 1,
    saraPrompt: ""
  })
  const [userName, setUserName] = useState("Friend");
  const { socket } = useSocket();

  // 1. Fetch Data
  useEffect(() => {
    async function getMyName() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/user/me`, {
          method: "GET", credentials: "include"
        })
        const data = await res.json();
        if(data?.user?.name) setUserName(data.user.name)
      } catch (err) { console.log(err) }
    }
    getMyName()
  }, [])

  useEffect(() => {
    if (!socket) return;
    socket.on("quiz_created", (res) => {
        toast.success(`Quiz created: ${res.quizId}`);
        handleClose();
    });
    return () => socket.off("quiz_created");
  }, [socket]);

  // 2. Handlers
  const handleClose = () => {
    toggleQuizForm();
    setTimeout(() => {
        setViewMode("menu");
        setFormData({ name: "", type: "", no_of_questions: 1, saraPrompt: "" });
        setSelectedQuizType("");
    }, 500);
  }

  const handleManualSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) return toast.error("Enter quiz name")
    if (!formData.type) return toast.error("Select quiz type")
    
    socket.emit("create_a_quiz", {
      name: formData.name,
      type: formData.type,
      no_of_questions: Number(formData.no_of_questions),
      isPrivate: formData.type === "personal"
    });
  }

  const handleSaraSubmit = (e) => {
    e.preventDefault();
    if(!formData.saraPrompt.trim()) return toast.error("Tell Sara what to create!");
    
    toast.loading("Sara is thinking...");
    setTimeout(() => {
        toast.dismiss();
        toast.success("Sara generated the quiz! (Demo)");
        handleClose();
    }, 2000);
  }

  // 3. New "Center Pop" Animation Variants
  const centerPopVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0, 
      borderRadius: "100%", // Start as circle
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      borderRadius: "0%", // Become rectangular full screen
      transition: { 
        type: "spring", 
        stiffness: 200, 
        damping: 25,
        duration: 0.5 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.5, 
      borderRadius: "100%",
      transition: { duration: 0.3 } 
    }
  };

  return (
    <>
      {/* --- Floating Button (Only visible when closed) --- */}
      <AnimatePresence>
        {!isQuizFormOpen && (
            <motion.div 
                className="fixed bottom-8 right-8 z-40"
                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
            >
                <button
                    onClick={toggleQuizForm}
                    className="h-16 w-16 rounded-full shadow-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center border-4 border-white"
                >
                    <Plus size={32} strokeWidth={3} />
                </button>
            </motion.div>
        )}
      </AnimatePresence>

      {/* --- Full Page Center Pop Overlay --- */}
      <AnimatePresence>
        {isQuizFormOpen && (
          <motion.div
            variants={centerPopVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden origin-center"
          >
            {/* Background Decorations (Bubbles for Bright Feel) */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            {/* --- Header --- */}
            <div className="relative flex items-center justify-between p-6 md:px-10 z-10">
                <div className="flex items-center gap-3">
                    {viewMode !== "menu" && (
                        <button onClick={() => setViewMode("menu")} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-700">
                            <ArrowLeft size={24} />
                        </button>
                    )}
                    <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
                        {viewMode === "sara" ? <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-500">Sara AI</span> : 
                         viewMode === "manual" ? "Custom Quiz" : "Create Quiz"}
                    </h2>
                </div>
                <button onClick={handleClose} className="p-3 bg-red-50 hover:bg-red-100 rounded-full transition-colors group">
                    <X size={26} className="text-red-500 group-hover:rotate-90 transition-transform" />
                </button>
            </div>

            {/* --- Main Content Area --- */}
            <div className="relative flex-1 flex flex-col items-center justify-center p-6 w-full max-w-5xl mx-auto z-10 overflow-y-auto">
                
                {/* 1. SELECTION MENU */}
                {viewMode === "menu" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full h-full max-h-[500px] items-center">
                        
                        {/* Sara AI Card */}
                        <motion.div 
                            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(255, 100, 100, 0.25)" }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setViewMode("sara")}
                            className="h-full cursor-pointer rounded-3xl p-8 bg-gradient-to-br from-[#FF9A9E] to-[#FECFEF] text-white shadow-xl flex flex-col justify-between relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:scale-125 transition-transform duration-700">
                                <Sparkles size={180} />
                            </div>
                            
                            <div className="bg-white/30 backdrop-blur-md w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner">
                                <Bot size={36} className="text-white" />
                            </div>
                            
                            <div className="space-y-2">
                                <h3 className="text-4xl font-extrabold">Create with Sara</h3>
                                <p className="text-white/90 text-lg font-medium">Your personal AI assistant.</p>
                                <p className="text-white/80 text-sm">"Just tell me what you want!"</p>
                            </div>

                            <div className="flex items-center gap-2 bg-white text-pink-500 font-bold px-5 py-3 rounded-xl w-fit mt-4">
                                Ask Sara <Sparkles size={18} />
                            </div>
                        </motion.div>

                        {/* Manual Card */}
                        <motion.div 
                            whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setViewMode("manual")}
                            className="h-full cursor-pointer rounded-3xl p-8 bg-white border-2 border-gray-100 hover:border-blue-200 text-gray-800 shadow-lg flex flex-col justify-between relative overflow-hidden group"
                        >
                             <div className="absolute bottom-[-20px] right-[-20px] text-gray-100 group-hover:text-blue-50 transition-colors">
                                <Zap size={200} />
                            </div>

                            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600">
                                <User size={32} />
                            </div>
                            
                            <div className="space-y-2 z-10">
                                <h3 className="text-4xl font-bold">Manual Setup</h3>
                                <p className="text-gray-500 text-lg">You are the boss.</p>
                                <p className="text-gray-400 text-sm">Set questions, timer & type manually.</p>
                            </div>

                            <div className="flex items-center gap-2 bg-gray-100 text-gray-700 font-bold px-5 py-3 rounded-xl w-fit mt-4 group-hover:bg-blue-600 group-hover:text-white transition-colors z-10">
                                Start Building <ArrowLeft size={18} className="rotate-180" />
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* 2. SARA INTERFACE */}
                {viewMode === "sara" && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        className="w-full max-w-3xl flex flex-col items-center gap-6 text-center"
                    >
                        <div className="w-28 h-28 bg-gradient-to-tr from-pink-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-bounce-slow">
                            <Bot size={56} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-bold text-gray-800">
                            Hey {userName}, I'm Ready!
                        </h2>
                        <p className="text-gray-500 text-lg max-w-lg">
                            Describe the quiz you want (topic, difficulty, number of questions) and I'll generate it instantly.
                        </p>
                        
                        <form onSubmit={handleSaraSubmit} className="w-full relative mt-4">
                            <textarea
                                className="w-full p-6 text-2xl rounded-[2rem] border-2 border-pink-100 bg-white focus:ring-4 focus:ring-pink-200 focus:border-pink-300 outline-none resize-none shadow-sm text-gray-700 placeholder-gray-300 transition-all"
                                rows="3"
                                placeholder="e.g. 'A hard quiz about Space with 5 questions'"
                                value={formData.saraPrompt}
                                onChange={(e) => setFormData({...formData, saraPrompt: e.target.value})}
                                autoFocus
                            />
                            <button className="absolute bottom-4 right-4 bg-black text-white px-8 py-3 rounded-full font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-lg">
                                <Sparkles size={18} className="text-yellow-400" /> Generate
                            </button>
                        </form>
                    </motion.div>
                )}

                {/* 3. MANUAL FORM */}
                {viewMode === "manual" && (
                    <motion.form 
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleManualSubmit}
                        className="w-full max-w-lg flex flex-col gap-6 bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
                    >
                         {/* Name */}
                         <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Quiz Name</label>
                            <input
                                className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-100 focus:bg-white focus:border-blue-500 outline-none text-lg transition-all text-gray-900 placeholder-gray-400"
                                placeholder="Enter a catchy title..."
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                         </div>

                         {/* Type Buttons */}
                         <div className="grid grid-cols-2 gap-4">
                            <button
                                type="button"
                                onClick={() => { setSelectedQuizType("personal"); setFormData({...formData, type: "personal"}) }}
                                className={`p-4 rounded-xl border-2 font-bold flex flex-col items-center gap-2 transition-all ${selectedQuizHostType === "personal" ? "border-purple-500 bg-purple-50 text-purple-600 shadow-md" : "border-gray-100 text-gray-400 hover:bg-gray-50"}`}
                            >
                                <User size={28} /> Personal
                            </button>
                            <button
                                type="button"
                                onClick={() => { setSelectedQuizType("host"); setFormData({...formData, type: "host"}) }}
                                className={`p-4 rounded-xl border-2 font-bold flex flex-col items-center gap-2 transition-all ${selectedQuizHostType === "host" ? "border-blue-500 bg-blue-50 text-blue-600 shadow-md" : "border-gray-100 text-gray-400 hover:bg-gray-50"}`}
                            >
                                <Users size={28} /> Host Public
                            </button>
                         </div>

                         {/* Questions Count */}
                         <AnimatePresence>
                            {selectedQuizHostType && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }} 
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Number of Questions</label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            type="range" max="10" min="1"
                                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                            value={formData.no_of_questions}
                                            onChange={(e) => setFormData({...formData, no_of_questions: e.target.value})}
                                        />
                                        <span className="text-2xl font-bold text-blue-600 w-8 text-center">{formData.no_of_questions}</span>
                                    </div>
                                </motion.div>
                            )}
                         </AnimatePresence>

                         <button 
                            type="submit" 
                            disabled={!selectedQuizHostType}
                            className={`w-full py-4 rounded-xl text-white font-bold text-xl transition-all shadow-lg ${selectedQuizHostType ? "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02]" : "bg-gray-300 cursor-not-allowed"}`}
                         >
                            Create Quiz
                         </button>
                    </motion.form>
                )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default CreateAQuiz