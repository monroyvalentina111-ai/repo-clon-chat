function ChatSidebar({ chats, activeChatId, onSelectChat, onCreateChat }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Chats</h2>
        <button type="button" onClick={onCreateChat}>
          + Nuevo
        </button>
      </div>

      <ul className="chat-list">
        {chats.map((chat) => {
          const isActive = chat.id === activeChatId
          const lastMessage = chat.messages[chat.messages.length - 1]

          return (
            <li key={chat.id}>
              <button
                type="button"
                className={isActive ? 'chat-item active' : 'chat-item'}
                onClick={() => onSelectChat(chat.id)}
              >
                <img
                  src={chat.avatar}
                  alt={`Foto de ${chat.name}`}
                  className="avatar"
                />
                <div className="chat-item-text">
                  <strong>{chat.name}</strong>
                  <span>{lastMessage ? lastMessage.text : 'Sin mensajes'}</span>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default ChatSidebar