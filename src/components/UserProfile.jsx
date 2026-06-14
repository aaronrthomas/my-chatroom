import { useState } from 'react';

export default function UserProfile({ user, displayName, onNameUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(displayName);

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(/(?=[A-Z])/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  const getAvatarColor = (name) => {
    if (!name) return '#6c5ce7';
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 55%)`;
  };

  const handleSave = () => {
    if (editValue.trim()) {
      onNameUpdate(editValue.trim());
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setEditValue(displayName);
      setIsEditing(false);
    }
  };

  return (
    <div className="user-profile">
      <div className="user-profile-inner">
        <div
          className="user-avatar"
          style={{ background: getAvatarColor(displayName) }}
        >
          {getInitials(displayName)}
        </div>

        <div className="user-name-section">
          {isEditing ? (
            <div className="user-name-edit">
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                maxLength={20}
                id="user-name-input"
              />
              <button onClick={handleSave}>Save</button>
            </div>
          ) : (
            <>
              <div className="user-name-display">
                {displayName}
                <button
                  className="edit-name-btn"
                  onClick={() => {
                    setEditValue(displayName);
                    setIsEditing(true);
                  }}
                  title="Edit display name"
                  id="edit-name-btn"
                >
                  ✏️
                </button>
              </div>
              <div className="user-status">Online</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
