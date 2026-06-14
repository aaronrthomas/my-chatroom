import { useState, useEffect } from 'react';
import { db } from '../firebase';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from 'firebase/firestore';
import { formatTime } from '../utils';
import CreateRoomModal from './CreateRoomModal';
import UserProfile from './UserProfile';

export default function Sidebar({
  user,
  displayName,
  onNameUpdate,
  activeRoomId,
  onSelectRoom,
  isOpen,
  onClose,
}) {
  const [rooms, setRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Subscribe to rooms collection
  useEffect(() => {
    const q = query(collection(db, 'rooms'), orderBy('lastActivity', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const roomList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setRooms(roomList);
    });

    return () => unsubscribe();
  }, []);

  // Filter rooms by search
  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo">C</div>
            <h1>ChatRoom</h1>
          </div>
          <div className="sidebar-search">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-rooms-input"
            />
          </div>
        </div>

        {/* Room List */}
        <div className="room-list">
          <div className="room-list-header">
            <span>Rooms ({filteredRooms.length})</span>
            <button
              className="create-room-btn"
              onClick={() => setShowCreateModal(true)}
              title="Create a new room"
              id="create-room-btn"
            >
              +
            </button>
          </div>

          {filteredRooms.length === 0 ? (
            <div className="no-rooms">
              <span className="empty-icon">—</span>
              <p>
                {searchQuery
                  ? 'No rooms match your search'
                  : 'No rooms yet. Create one!'}
              </p>
            </div>
          ) : (
            filteredRooms.map((room) => (
              <div
                key={room.id}
                className={`room-item ${activeRoomId === room.id ? 'active' : ''}`}
                onClick={() => onSelectRoom(room)}
                id={`room-${room.id}`}
              >
                <div className="room-emoji">{room.emoji || '#'}</div>
                <div className="room-info">
                  <div className="room-name">{room.name}</div>
                  <div className="room-preview">
                    {room.description || 'No description'}
                  </div>
                </div>
                <div className="room-meta">
                  <span className="room-time">
                    {formatTime(room.lastActivity)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* User Profile */}
        <UserProfile
          user={user}
          displayName={displayName}
          onNameUpdate={onNameUpdate}
        />
      </aside>

      {/* Create Room Modal */}
      {showCreateModal && (
        <CreateRoomModal
          user={user}
          onClose={() => setShowCreateModal(false)}
          onCreated={(room) => onSelectRoom(room)}
        />
      )}
    </>
  );
}
