import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const ROOM_EMOJIS = ['#', '💬', '🎮', '🎵', '📚', '🌍', '💡', '🎨', '⚡', '☕'];

export default function CreateRoomModal({ user, onClose, onCreated }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [emoji, setEmoji] = useState('#');
  const [creating, setCreating] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim() || creating) return;

    setCreating(true);
    try {
      const docRef = await addDoc(collection(db, 'rooms'), {
        name: name.trim(),
        description: description.trim(),
        emoji,
        createdAt: serverTimestamp(),
        createdBy: user.uid,
        lastActivity: serverTimestamp(),
        memberCount: 0,
      });

      onCreated?.({ id: docRef.id, name: name.trim(), description: description.trim(), emoji });
      onClose();
    } catch (err) {
      console.error('Error creating room:', err);
      setCreating(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Create a room</h3>
        <form onSubmit={handleCreate}>
          <div className="modal-field">
            <label htmlFor="room-name-input">Name</label>
            <input
              id="room-name-input"
              type="text"
              placeholder="general"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={30}
              autoFocus
            />
          </div>

          <div className="modal-field">
            <label htmlFor="room-desc-input">Description</label>
            <textarea
              id="room-desc-input"
              placeholder="What's this room for?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={100}
              rows={2}
            />
          </div>

          <div className="modal-field">
            <label>Icon</label>
            <div className="emoji-picker">
              {ROOM_EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  className={`emoji-option ${emoji === e ? 'selected' : ''}`}
                  onClick={() => setEmoji(e)}
                  id={`emoji-${e}`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn-create"
              disabled={!name.trim() || creating}
              id="create-room-submit"
            >
              {creating ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
