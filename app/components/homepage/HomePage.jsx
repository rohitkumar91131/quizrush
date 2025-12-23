import React from 'react'
import CreateAQuiz from './CreateAQuiz'
import Header from '../Header'
import QuizLobby from './QuizLobby/QuizLobby'
import QuizWaitingRoom from './QuizWaitingRoom/QuizWaitingRoom'

function HomePage() {
  return (
    <>
      <div className="mt-[10dvh] min-h-screen w-[100dvw] overflow-x-hidden">
        <Header/>
        
        {/* <h1 className="text-center text-2xl mt-h-[10dvh]">Welcome to Quiz App</h1> */}
        
        <CreateAQuiz/>
        <QuizLobby/>
        {/* <QuizWaitingRoom/> */}
      </div>
    </>
  )
}

export default HomePage