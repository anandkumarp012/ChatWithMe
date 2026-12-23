import React, { useContext } from 'react'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'
import SideBar from '../components/SideBar'
import { ChatContext } from '../../context/ChatContext'

const Home = () => {
  const { selectedUser } = useContext(ChatContext)

  return (
    <div className='w-full h-screen sm:px-[10%] sm:py-[5%]'>
      <div
        className={`bg-[var(--surface)] border border-[var(--border-color)] shadow-xl shadow-[#796349]/10 rounded-2xl overflow-hidden h-full grid relative
        ${selectedUser 
          ? "md:grid-cols-[1fr_1.8fr_0.9fr]" 
          : "md:grid-cols-2"
        }`}
      >
        <SideBar />
        <ChatContainer />
        <RightSideBar />
      </div>
    </div>
  )
}

export default Home