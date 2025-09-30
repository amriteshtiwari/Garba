import React, { useState, useEffect, useCallback } from 'react';
import type { Player, Character } from '../types';
import { CHARACTERS, DANCE_MOVES } from '../constants';
import { Avatar } from './Avatar';

interface DanceRoomProps {
  userPlayer: Player;
  roomCode: string;
  onLeave: () => void;
}

const BOT_NAMES = ['Aarav', 'Diya', 'Ishaan', 'Mira', 'Reyansh', 'Saanvi', 'Vivaan'];

const generateBots = (count: number, existingChars: Character[]): Player[] => {
    const bots: Player[] = [];
    const availableChars = CHARACTERS.filter(c => !existingChars.find(ec => ec.id === c.id));
    const availableNames = BOT_NAMES.slice();

    for (let i = 0; i < count; i++) {
        const charIndex = Math.floor(Math.random() * availableChars.length);
        const nameIndex = Math.floor(Math.random() * availableNames.length);
        bots.push({
            id: `bot-${i}`,
            name: availableNames.splice(nameIndex, 1)[0] || `Bot ${i+1}`,
            character: availableChars.splice(charIndex, 1)[0] || CHARACTERS[i % CHARACTERS.length],
            isUser: false,
        });
    }
    return bots;
};

export const DanceRoom: React.FC<DanceRoomProps> = ({ userPlayer, roomCode, onLeave }) => {
    const [players, setPlayers] = useState<Player[]>([]);
    const [danceMoves, setDanceMoves] = useState<Record<string, string>>({});
    const [rotation, setRotation] = useState(0);
    const [radiusMultiplier, setRadiusMultiplier] = useState(1);
    const [isRotating, setIsRotating] = useState(true);
    const [radius, setRadius] = useState({ x: 45, y: 30 });

    useEffect(() => {
        const bots = generateBots(7, [userPlayer.character]);
        const allPlayers = [userPlayer, ...bots].sort(() => Math.random() - 0.5);
        setPlayers(allPlayers);

        const initialMoves: Record<string, string> = {};
        allPlayers.forEach(p => {
            initialMoves[p.id] = 'idle';
        });
        setDanceMoves(initialMoves);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userPlayer]);

    useEffect(() => {
        const updateRadius = () => {
            const isMobile = window.innerWidth < 768; // Tailwind's 'md' breakpoint
            if (isMobile) {
                setRadius({ x: 38, y: 25 });
            } else {
                setRadius({ x: 45, y: 30 });
            }
        };

        updateRadius();
        window.addEventListener('resize', updateRadius);
        return () => window.removeEventListener('resize', updateRadius);
    }, []);

    useEffect(() => {
        let animationFrameId: number;
        const animate = () => {
            if (isRotating) {
                setRotation(prevRotation => (prevRotation + 0.0005) % (2 * Math.PI));
            }
            animationFrameId = requestAnimationFrame(animate);
        };
        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isRotating]);

    const handleDance = (move: string) => {
        if (move === 'in-out') {
            setIsRotating(false); // Pause rotation for smooth transition
            setRadiusMultiplier(0.4); // Move in
            setTimeout(() => {
                setRadiusMultiplier(1); // Move out
            }, 750);
            // Resume rotation after the animation completes
            setTimeout(() => {
                setIsRotating(true);
            }, 1500);
        }

        setDanceMoves(() => {
            const newMoves: Record<string, string> = {};
            players.forEach(p => {
                newMoves[p.id] = move;
            });
            return newMoves;
        });

        setTimeout(() => {
            setDanceMoves(() => {
                const newMoves: Record<string, string> = {};
                players.forEach(p => {
                    newMoves[p.id] = 'idle';
                });
                return newMoves;
            });
        }, 1500);
    };
    
    const getPosition = useCallback((index: number, total: number, radiusX: number, radiusY: number, rotation: number, multiplier: number) => {
        const angle = (index / total) * 2 * Math.PI + rotation;
        const x = 50 + radiusX * multiplier * Math.cos(angle);
        const y = 50 + radiusY * multiplier * Math.sin(angle);
        return {
            left: `${x}%`,
            top: `${y}%`,
            transform: `translate(-50%, -50%)`,
        };
    }, []);


    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 overflow-hidden">
            <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-black bg-opacity-20">
                <div>
                    <h1 className="font-brand text-5xl text-yellow-300">Garba Groove</h1>
                    <p className="text-slate-300">Room Code: <span className="font-bold text-pink-400 tracking-widest">{roomCode}</span></p>
                </div>
                <button
                    onClick={onLeave}
                    className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                    Leave Room
                </button>
            </header>

            <main className="relative w-full h-[60vh] md:h-[70vh] max-w-7xl mt-20">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 md:w-96 md:h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="w-64 h-64 md:w-96 md:h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
                </div>
                {players.map((player, index) => (
                    <Avatar
                        key={player.id}
                        player={player}
                        danceMove={danceMoves[player.id] || 'idle'}
                        style={getPosition(index, players.length, radius.x, radius.y, rotation, radiusMultiplier)}
                    />
                ))}
            </main>

            <footer className="absolute bottom-0 left-0 right-0 p-4 bg-black bg-opacity-20">
                <div className="flex justify-center items-center space-x-2 md:space-x-4">
                    <p className="hidden md:block text-lg font-semibold mr-4">Your Moves:</p>
                    {DANCE_MOVES.filter(m => m !== 'idle').map(move => (
                        <button
                            key={move}
                            onClick={() => handleDance(move)}
                            className="px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-orange-500 to-pink-600 text-white font-bold rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-110 capitalize"
                        >
                            {move.replace('-', ' ')}
                        </button>
                    ))}
                </div>
            </footer>
        </div>
    );
};