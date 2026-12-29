import { useEffect, useState } from 'react'
import ChatSidebar from './components/Chatsidebar'
import ChatWindow from './components/Chatwindow'
import './App.css'

const AVATARS = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
  'https://randomuser.me/api/portraits/men/75.jpg'
]

const initialChats = [
  {
    id: 'chat-1',
    name: 'Sofía (Facu)',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    phone: '+54 11 5555-0142',
    status: 'En línea',
    messages: [
      { id: 'm-1', sender: 'them', text: 'Hola! Pasaste el TP o todavía lo estás revisando?', time: '18:10' },
      { id: 'm-2', sender: 'me', text: 'holaa, recién acomodé el css y me falta revisar un detalle', time: '18:12' },
      { id: 'm-3', sender: 'them', text: 'Tranqui, si querés después miramos juntas el tema de las burbujas.', time: '18:13' },
      { id: 'm-4', sender: 'me', text: 'dale genial, mil gracias', time: '18:14' }
    ]
  },
  {
    id: 'chat-2',
    name: 'Ayudante de catedra',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    phone: '+54 11 5555-0199',
    status: 'Disponible',
    messages: [
      { id: 'm-5', sender: 'them', text: 'Buenos días. Le recordamos que la entrega cierra antes del plazo indicado.', time: '09:00' },
      { id: 'm-6', sender: 'me', text: 'buenas! ya lo tengo casi listo, solo subo el repo', time: '09:05' },
      { id: 'm-7', sender: 'them', text: 'Perfecto. Ante cualquier inconveniente con el enlace, responda por este medio.', time: '09:06' }
    ]
  }
]

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function App() {
  const [chats, setChats] = useState(initialChats)
  const [activeChatId, setActiveChatId] = useState('chat-1')
  const [showContactInfo, setShowContactInfo] = useState(false)

  const activeChat = chats.find((chat) => chat.id === activeChatId) || null

  function handleSelectChat(chatId) {
    setActiveChatId(chatId)
    setShowContactInfo(false)
  }

  function handleCreateChat() {
    const index = chats.length % AVATARS.length
    const newId = `chat-${Date.now()}`
    const newChat = {
      id: newId,
      name: `Contacto ${chats.length + 1}`,
      avatar: AVATARS[index],
      phone: `+54 11 5555-01${10 + chats.length}`,
      status: 'Disponible',
      messages: []
    }

    setChats((prevChats) => [...prevChats, newChat])
    setActiveChatId(newId)
    setShowContactInfo(false)
  }

  function handleSendMessage(text) {
    if (!activeChatId) return

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      text,
      time: getCurrentTime()
    }


    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === activeChatId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    )
  }

 
  return (
    <main className="app-layout">
      <ChatSidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onCreateChat={handleCreateChat}
      />
      <ChatWindow
        chat={activeChat}
        onSendMessage={handleSendMessage}
        showContactInfo={showContactInfo}
        onToggleContactInfo={() => setShowContactInfo((prev) => !prev)}
      />
    </main>
  )
}

export default App