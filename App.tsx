
import React, { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { DanceRoom } from './components/DanceRoom';
import type { Player, Character } from './types';

type Screen = 'home' | 'room';

interface RoomDetails {
  userPlayer: Player;
  roomCode: string;
}

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [roomDetails, setRoomDetails] = useState<RoomDetails | null>(null);

  const handleJoin = (name: string, character: Character, roomCode: string) => {
    const userPlayer: Player = {
      id: 'user-' + Date.now(),
      name,
      character,
      isUser: true,
    };
    setRoomDetails({ userPlayer, roomCode });
    setScreen('room');
  };

  const handleLeave = () => {
    setRoomDetails(null);
    setScreen('home');
  };

  return (
    <div className="w-full min-h-screen">
      {screen === 'home' && <HomeScreen onJoin={handleJoin} />}
      {screen === 'room' && roomDetails && (
        <DanceRoom
          userPlayer={roomDetails.userPlayer}
          roomCode={roomDetails.roomCode}
          onLeave={handleLeave}
        />
      )}
    </div>
  );
};

export default App;
