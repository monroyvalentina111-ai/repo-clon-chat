import { useState } from 'react'

function ChatWindow({ chat, onSendMessage, showContactInfo, onToggleContactInfo }) {
  const [draft, setDraft] = useState('')

  if (!chat) {
    return (
      <section className="chat-window">
        <p className="empty-state">Elegí o creá un chat para empezar.</p>
      </section>
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed) return

    onSendMessage(trimmed)
    setDraft('')
  }

  return (
    <section className="chat-window">
      <header className="chat-header">
        <button
          type="button"
          className="contact-trigger"
          onClick={onToggleContactInfo}
          title="Ver datos del contacto"
        >
          <img
            src={chat.avatar}
            alt={`Foto de ${chat.name}`}
            className="avatar"
          />
          <div className="contact-meta">
            <h2>{chat.name}</h2>
            <span>
              {chat.messages.length} mensajes · {chat.status}
            </span>
          </div>
        </button>
      </header>

      {showContactInfo && (
        <aside className="contact-card">
          <img
            src={chat.avatar}
            alt={`Foto de ${chat.name}`}
            className="avatar-lg"
          />
          <h3>{chat.name}</h3>
          <p>
            <strong>Teléfono:</strong> {chat.phone}
          </p>
          <p>
            <strong>Estado:</strong> {chat.status}
          </p>
          <button type="button" onClick={onToggleContactInfo}>
            Cerrar
          </button>
        </aside>
      )}

      <div className="messages-list">
        {chat.messages.length === 0 ? (
          <p className="empty-state">Todavía no hay mensajes en este chat.</p>
        ) : (
          chat.messages.map((msg) => (
            <article
              key={msg.id}
              className={msg.sender === 'me' ? 'message sent' : 'message received'}
            >
              <p>{msg.text}</p>
              <time>{msg.time}</time>
            </article>
          ))
        )}
      </div>

      <form className="message-form" onSubmit={handleSubmit}>
        <label htmlFor="mensaje" className="sr-only">
          Mensaje
        </label>
        <input
          id="mensaje"
          name="mensaje"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Escribí un mensaje..."
        />
        <button type="submit">Enviar</button>
      </form>
    </section>
  )
}

export default ChatWindow