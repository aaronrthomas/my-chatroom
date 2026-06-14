import { useState, useEffect } from 'react';
import { onAuthChange, signInAnon, db } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import Sidebar from './components/Sidebar';
import ChatRoom from './components/ChatRoom';
import WelcomeScreen from './components/WelcomeScreen';

// Generate a random display name
const adjectives = ['Swift', 'Bright', 'Cosmic', 'Silent', 'Mystic', 'Golden', 'Shadow', 'Crystal', 'Lunar', 'Solar', 'Nova', 'Stellar', 'Azure', 'Amber', 'Frost'];
const nouns = ['Fox', 'Owl', 'Wolf', 'Hawk', 'Lynx', 'Puma', 'Raven', 'Phoenix', 'Dragon', 'Tiger', 'Falcon', 'Cobra', 'Viper', 'Eagle', 'Panther'];

function generateName() {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  return `${adj}${noun}`;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [activeRoom, setActiveRoom] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);

        // Check if user has a profile in Firestore
        const userRef = doc(db, 'users', firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setDisplayName(userSnap.data().displayName);
        } else {
          // Create a new user profile
          const name = generateName();
          await setDoc(userRef, {
            displayName: name,
            createdAt: serverTimestamp(),
          });
          setDisplayName(name);
        }
      } else {
        setUser(null);
        setDisplayName('');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Auto sign-in anonymously
  useEffect(() => {
    signInAnon().catch(console.error);
  }, []);

  // Handle room selection
  const handleSelectRoom = (room) => {
    setActiveRoomId(room.id);
    setActiveRoom(room);
    setSidebarOpen(false);
  };

  // Handle display name update
  const handleNameUpdate = async (newName) => {
    if (!user || !newName.trim()) return;
    const trimmedName = newName.trim();
    setDisplayName(trimmedName);

    const userRef = doc(db, 'users', user.uid);
    await setDoc(userRef, { displayName: trimmedName }, { merge: true });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Connecting to ChatRoom...</p>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        user={user}
        displayName={displayName}
        onNameUpdate={handleNameUpdate}
        activeRoomId={activeRoomId}
        onSelectRoom={handleSelectRoom}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        {activeRoom ? (
          <ChatRoom
            room={activeRoom}
            user={user}
            displayName={displayName}
            onMenuToggle={() => setSidebarOpen(true)}
          />
        ) : (
          <WelcomeScreen onMenuToggle={() => setSidebarOpen(true)} />
        )}
      </main>
    </div>
  );
}
