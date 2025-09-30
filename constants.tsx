import React from 'react';
import type { Character } from './types';

// FIX: Replaced JSX.Element with React.ReactElement to resolve 'Cannot find namespace JSX' error.
const MaleAvatar1: React.ReactElement = (
    <svg viewBox="0 0 100 150" className="w-full h-full">
      <circle cx="50" cy="30" r="15" fill="#f2a65e"/>
      <rect x="30" y="50" width="40" height="60" rx="10" fill="#e74c3c"/>
      <rect x="35" y="55" width="30" height="5" fill="#f1c40f" />
      <rect x="40" y="110" width="20" height="30" fill="#2c3e50"/>
      <circle cx="35" cy="80" r="5" fill="#3498db" />
      <circle cx="65" cy="80" r="5" fill="#3498db" />
    </svg>
);

// FIX: Replaced JSX.Element with React.ReactElement to resolve 'Cannot find namespace JSX' error.
const FemaleAvatar1: React.ReactElement = (
    <svg viewBox="0 0 100 150" className="w-full h-full">
        <circle cx="50" cy="30" r="15" fill="#f5cba7"/>
        <path d="M 30 50 L 20 110 H 80 L 70 50 Z" fill="#9b59b6"/>
        <circle cx="50" cy="55" r="10" fill="#f39c12"/>
        <rect x="25" y="110" width="50" height="5" fill="#e74c3c" />
        <rect x="45" y="15" width="10" height="10" fill="#e74c3c" />
    </svg>
);

// FIX: Replaced JSX.Element with React.ReactElement to resolve 'Cannot find namespace JSX' error.
const MaleAvatar2: React.ReactElement = (
    <svg viewBox="0 0 100 150" className="w-full h-full">
        <circle cx="50" cy="30" r="15" fill="#d0a279"/>
        <rect x="30" y="50" width="40" height="60" rx="10" fill="#27ae60"/>
        <path d="M 30 50 L 70 50 L 50 70 Z" fill="#2ecc71" />
        <rect x="40" y="110" width="20" height="30" fill="#34495e"/>
    </svg>
);

// FIX: Replaced JSX.Element with React.ReactElement to resolve 'Cannot find namespace JSX' error.
const FemaleAvatar2: React.ReactElement = (
    <svg viewBox="0 0 100 150" className="w-full h-full">
        <circle cx="50" cy="30" r="15" fill="#f5cba7"/>
        <path d="M 30 50 L 20 110 H 80 L 70 50 Z" fill="#e67e22"/>
        <rect x="20" y="100" width="60" height="10" fill="#d35400" />
        <rect x="25" y="110" width="50" height="5" fill="#f1c40f" />
        <circle cx="45" cy="15" r="5" fill="#f1c40f" />
    </svg>
);


export const CHARACTERS: Character[] = [
    { id: 'm1', name: 'Rohan', svg: MaleAvatar1 },
    { id: 'f1', name: 'Priya', svg: FemaleAvatar1 },
    { id: 'm2', name: 'Vikram', svg: MaleAvatar2 },
    { id: 'f2', name: 'Anjali', svg: FemaleAvatar2 },
];

export const DANCE_MOVES = ['idle', 'clap', 'jump', 'step-aside', 'in-out'];