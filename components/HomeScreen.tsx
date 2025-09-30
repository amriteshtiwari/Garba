
import React, { useState } from 'react';
import { CharacterSelector } from './CharacterSelector';
import { CHARACTERS } from '../constants';
import type { Character } from '../types';

interface HomeScreenProps {
  onJoin: (name: string, character: Character, roomCode: string) => void;
}

const generateRoomCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onJoin }) => {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [selectedCharacterId, setSelectedCharacterId] = useState(CHARACTERS[0].id);
  const [isCreating, setIsCreating] = useState(true);
  const [error, setError] = useState('');

  const handleJoin = () => {
    if (!name.trim()) {
        setError('Please enter your name.');
        return;
    }
    const finalRoomCode = isCreating ? generateRoomCode() : roomCode;
    if (!isCreating && !finalRoomCode.trim()) {
        setError('Please enter a room code.');
        return;
    }
    const selectedCharacter = CHARACTERS.find(c => c.id === selectedCharacterId);
    if (selectedCharacter) {
        onJoin(name, selectedCharacter, finalRoomCode);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="w-full max-w-md mx-auto bg-slate-800 rounded-2xl shadow-2xl shadow-purple-500/20 p-8 space-y-6">
        <div className="text-center">
          <h1 className="font-brand text-7xl text-yellow-300">Garba Groove</h1>
          <p className="text-slate-300 mt-2">Your Virtual Navratri Celebration</p>
        </div>

        <div className="flex bg-slate-700 rounded-lg p-1">
            <button 
                onClick={() => setIsCreating(true)}
                className={`w-1/2 py-2 rounded-md text-sm font-bold transition-colors ${isCreating ? 'bg-pink-600 text-white' : 'text-slate-300 hover:bg-slate-600'}`}>
                Create Room
            </button>
            <button 
                onClick={() => setIsCreating(false)}
                className={`w-1/2 py-2 rounded-md text-sm font-bold transition-colors ${!isCreating ? 'bg-pink-600 text-white' : 'text-slate-300 hover:bg-slate-600'}`}>
                Join Room
            </button>
        </div>

        <div className="space-y-4">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Your Name"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
            />
            {!isCreating && (
                <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    placeholder="Enter Room Code"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-pink-500 focus:outline-none"
                />
            )}
        </div>

        <CharacterSelector
          characters={CHARACTERS}
          selectedCharacterId={selectedCharacterId}
          onSelect={setSelectedCharacterId}
        />
        
        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          onClick={handleJoin}
          className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          {isCreating ? "Create & Dance!" : "Join & Dance!"}
        </button>
      </div>
    </div>
  );
};
