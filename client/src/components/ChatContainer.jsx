import React, { useContext, useEffect, useState } from 'react'
import assets from '../assets/assets'
import { formateMessageTime } from '../lib/utils'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/authContextStore'
import { CalendarIcon } from 'lucide-react'
import { Calendar } from './ui/calendar'

const ChatContainer = () => {
  const { messages, selectedUser, setSelectedUser, sendMessage, getMessages } = useContext(ChatContext)
  const { authUser, onlineUsers } = useContext(AuthContext)
  const scrollEnd = React.useRef()
  const [input, setInput] = useState('')
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id)
    }
  }, [selectedUser, getMessages])

  useEffect(() => {
    scrollEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim() && !selectedDate) return
    let text = input.trim();
    if (selectedDate) {
      const dateStr = selectedDate.toLocaleDateString();
      text = `[Scheduled for ${dateStr}]: ` + text;
    }
    await sendMessage({ text })
    setInput('')
    setSelectedDate(null)
    setShowCalendar(false)
  }

  const handleSendImage = async (e) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onloadend = async () => {
      await sendMessage({ image: reader.result })
      e.target.value = ''
    }
    reader.readAsDataURL(file)
  }

  return selectedUser ? (
    <div className='h-full overflow-scroll relative bg-[var(--surface)]'>
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-[var(--border-color)]'>
        <img src={selectedUser?.profilePic || assets.avatar_icon} alt='' className='w-8 rounded-full' />

        <p className='flex-1 text-lg text-[var(--text-color)] flex items-center gap-2'>
          {selectedUser?.fullName}
          <span
            className={`w-2 h-2 rounded-full ${
              onlineUsers?.includes(selectedUser?._id) ? 'bg-green-500' : 'bg-gray-400'
            }`}
          />
        </p>

        <img
          onClick={() => setSelectedUser(null)}
          src={assets.arrow_icon}
          alt=''
          className='md:hidden max-w-7 brightness-0 opacity-60'
        />

        <img
          src={assets.help_icon}
          alt=''
          className='max-md:hidden max-w-5 brightness-0 opacity-60'
        />
      </div>

      <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6'>
        {messages.map((msg, index) => (
          <div
            key={msg._id || index}
            className={`flex items-end gap-2 justify-end ${
              msg.senderId !== authUser?._id ? 'flex-row-reverse' : ''
            }`}
          >
            {msg.image ? (
              <img
                src={msg.image}
                alt=''
                className='max-w-57.5 border border-[var(--border-color)] rounded-lg overflow-hidden mb-8'
              />
            ) : (
              <p
                className={`p-2 max-w-50 md:text-sm font-light rounded-lg mb-8 break-all ${
                  msg.senderId === authUser?._id
                    ? 'bg-[var(--accent-color)] text-[var(--accent-foreground)]'
                    : 'bg-[var(--message-received)] text-[var(--text-color)]'
                } ${
                  msg.senderId === authUser?._id ? 'rounded-br-none' : 'rounded-bl-none'
                }`}
              >
                {msg.text}
              </p>
            )}

            <div className='text-center text-xs'>
              <img
                src={
                  msg.senderId === authUser?._id
                    ? authUser?.profilePic || assets.avatar_icon
                    : selectedUser?.profilePic || assets.avatar_icon
                }
                alt=''
                className='w-7 rounded-full'
              />
              <p className='text-[var(--text-muted)]'>{formateMessageTime(msg.createdAt)}</p>
            </div>
          </div>
        ))}

        <div ref={scrollEnd} />

        <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
          {showCalendar && (
            <div className="absolute bottom-16 right-4 bg-[var(--surface)] text-[var(--text-color)] p-2 rounded-lg shadow-lg z-50">
              <Calendar 
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md"
              />
            </div>
          )}
          <div className='flex-1 flex items-center bg-[var(--surface-muted)] border border-[var(--border-color)] px-3 rounded-full'>
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
              type='text'
              placeholder={selectedDate ? `Scheduled for ${selectedDate.toLocaleDateString()}` : 'Send a message'}
              className='flex-1 text-sm p-3 border-none bg-transparent outline-none text-[var(--text-color)] placeholder-[var(--text-subtle)]'
            />
            {selectedDate && (
              <button 
                onClick={() => setSelectedDate(null)} 
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-color)] mr-2"
              >
                Clear Date
              </button>
            )}
            <button
               onClick={() => setShowCalendar(!showCalendar)}
               className="mr-3 text-[var(--text-muted)] hover:text-[var(--text-color)] transition-colors"
               title="Schedule message"
            >
               <CalendarIcon className="w-5 h-5 cursor-pointer" />
            </button>
            <input
              onChange={handleSendImage}
              type='file'
              id='image'
              accept='image/png, image/jpeg'
              hidden
            />
            <label htmlFor='image'>
              <img src={assets.gallery_icon} alt='' className='w-5 mr-2 cursor-pointer brightness-0 opacity-60' />
            </label>
          </div>
          <img onClick={handleSendMessage} src={assets.send_button} alt='' className='w-7 cursor-pointer brightness-0 opacity-60' />
        </div>
      </div>
    </div>
  ) : null
}

export default ChatContainer