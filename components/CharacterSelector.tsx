
import React from 'react';
import type { Character } from '../types';

interface CharacterSelectorProps {
  characters: Character[];
  selectedCharacterId: string;
  onSelect: (id: string) => void;
}

export const CharacterSelector: React.FC<CharacterSelectorProps> = ({ characters, selectedCharacterId, onSelect }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-center mb-4 text-pink-300">Choose Your Character</h3>
      <div className="grid grid-cols-4 gap-4">
        {characters.map((char) => (
          <div
            key={char.id}
            onClick={() => onSelect(char.id)}
            className={`cursor-pointer rounded-lg p-2 transition-all duration-300 ${
              selectedCharacterId === char.id
                ? 'bg-pink-500 ring-4 ring-pink-300 transform scale-110'
                : 'bg-slate-700 hover:bg-slate-600'
            }`}
          >
            <div className="w-16 h-24 mx-auto">{char.svg}</div>
            <p className="text-center text-sm mt-2 font-medium">{char.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
