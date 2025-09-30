import React from 'react';
import type { Player } from '../types';

interface AvatarProps {
  player: Player;
  danceMove: string;
  style: React.CSSProperties;
}

const getAnimationClass = (danceMove: string) => {
    switch (danceMove) {
        case 'clap': return 'animate-bounce';
        case 'spin': return 'animate-spin';
        case 'wave': return 'animate-wiggle';
        case 'shake': return 'animate-shake';
        case 'jump': return 'animate-jump';
        case 'step-aside': return 'animate-step-aside';
        case 'in-out': return 'animate-in-out-bounce';
        default: return '';
    }
}

export const Avatar: React.FC<AvatarProps> = ({ player, danceMove, style }) => {
  const animationClass = getAnimationClass(danceMove);

  // The CSS transition for position is only needed for the 'in-out' move.
  // Keeping it on permanently interferes with the smooth circular rotation,
  // which is driven by rapid position updates via requestAnimationFrame.
  const transitionClass = danceMove === 'in-out' ? 'transition-all duration-700 ease-in-out' : '';

  return (
    <div
      className={`absolute flex flex-col items-center ${transitionClass}`}
      style={style}
    >
      <div className={`w-20 h-32 md:w-24 md:h-36 ${animationClass}`}>
        {player.character.svg}
      </div>
      <div className="mt-2 px-3 py-1 bg-black bg-opacity-50 rounded-full text-sm font-semibold text-center whitespace-nowrap">
        {player.name}
        {player.isUser && " (You)"}
      </div>
    </div>
  );
};