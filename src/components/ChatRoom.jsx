import { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  serverTimestamp,
  limit,
} from 'firebase/firestore';
import Message from './Message';
import { formatDateSeparator } from '../utils';

export default function ChatRoom({ room, user, displayName, onMenuToggle }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const isFirstLoad = useRef(true);

  // Subscribe to messages for this room
  useEffect(() => {
    if (!room?.id) return;

    isFirstLoad.current = true;
    setMessages([]);

    const q = query(
      collection(db, 'rooms', room.id, 'messages'),
      orderBy('createdAt', 'asc'),
      limit(200)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);

      // Scroll to bottom
      setTimeout(() => {
        scrollToBottom(isFirstLoad.current ? 'auto' : 'smooth');
        isFirstLoad.current = false;
      }, 50);
    });

    return () => unsubscribe();
  }, [room?.id]);

  const scrollToBottom = (behavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  const handleSend = async (e) => {
    e?.preventDefault();
    const text = newMessage.trim();
    if (!text || sending) return;

    setSending(true);
    setNewMessage('');

    // Auto-resize textarea back
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      // Add message to subcollection
      await addDoc(collection(db, 'rooms', room.id, 'messages'), {
        text,
        senderId: user.uid,
        senderName: displayName,
        createdAt: serverTimestamp(),
      });

      // Update room's lastActivity
      await updateDoc(doc(db, 'rooms', room.id), {
        lastActivity: serverTimestamp(),
      });
    } catch (err) {
      console.error('Error sending message:', err);
      setNewMessage(text); // Restore on error
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e) => {
    setNewMessage(e.target.value);
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  // Group messages by date for separators
  const renderMessages = () => {
    const elements = [];
    let lastDate = null;

    messages.forEach((msg, index) => {
      // Date separator
      if (msg.createdAt) {
        const msgDate = msg.createdAt.toDate
          ? msg.createdAt.toDate()
          : new Date(msg.createdAt);
        const dateStr = msgDate.toDateString();

        if (dateStr !== lastDate) {
          lastDate = dateStr;
          elements.push(
            <div key={`date-${dateStr}`} className="date-separator">
              <span>{formatDateSeparator(msg.createdAt)}</span>
            </div>
          );
        }
      }

      const isOwn = msg.senderId === user?.uid;
      const prevMsg = index > 0 ? messages[index - 1] : null;
      const isConsecutive = prevMsg && prevMsg.senderId === msg.senderId;

      elements.push(
        <Message
          key={msg.id}
          message={msg}
          isOwn={isOwn}
          isConsecutive={isConsecutive}
        />
      );
    });

    return elements;
  };

  return (
    <div className="chat-room">
      {/* Header */}
      <header className="chat-header">
        <button className="mobile-menu-btn" onClick={onMenuToggle}>
          ☰
        </button>
        <div className="chat-header-info">
          <h2>
            <span>{room.emoji || '💬'}</span> {room.name}
          </h2>
          <p>{room.description || 'No description'}</p>
        </div>
      </header>

      {/* Messages */}
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="messages-empty">
            <span className="empty-chat-icon">💭</span>
            <p>No messages yet. Start the conversation!</p>
          </div>
        ) : (
          renderMessages()
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="message-input-container">
        <form className="message-input-wrapper" onSubmit={handleSend}>
          <textarea
            ref={textareaRef}
            placeholder="Type a message..."
            value={newMessage}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            rows={1}
            id="message-input"
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!newMessage.trim() || sending}
            id="send-message-btn"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  );
}
