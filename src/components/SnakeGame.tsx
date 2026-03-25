import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const TRAIL_LENGTH = 6;

const SPEED_MAP = {
  easy: 150,
  medium: 80,
  hard: 40
};

export const SnakeGame: React.FC<{ theme: 'dark' | 'light', speedLevel: 'easy' | 'medium' | 'hard' }> = ({ theme, speedLevel }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [trail, setTrail] = useState<Point[]>([]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [isGlitching, setIsGlitching] = useState(false);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const gameSpeed = SPEED_MAP[speedLevel];

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 300);
        setFood(generateFood(newSnake));
      } else {
        const removedTail = newSnake.pop();
        if (removedTail) {
          setTrail(prevTrail => [removedTail, ...prevTrail].slice(0, TRAIL_LENGTH));
        }
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, gameSpeed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake, gameSpeed]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setTrail([]);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const primaryColor = theme === 'dark' ? '#00fff9' : '#ff0055';
  const secondaryColor = theme === 'dark' ? '#ff00ff' : '#00fff9';

  return (
    <div className={`flex flex-col items-center gap-8 p-10 border-4 relative overflow-hidden group transition-colors duration-500 ${theme === 'dark' ? 'bg-black border-[#00fff9]' : 'bg-white border-[#ff0055]'}`}>
      <div className={`absolute top-0 left-0 w-full h-1 animate-pulse ${theme === 'dark' ? 'bg-[#00fff9]' : 'bg-[#ff0055]'}`} />
      
      <div className="flex justify-between w-full items-end">
        <div className="flex flex-col gap-2">
          <span className={`text-[8px] font-pixel uppercase tracking-widest ${theme === 'dark' ? 'text-[#ff00ff]' : 'text-[#ff0055]'}`}>DATA_STREAM_01</span>
          <div className={`font-pixel text-2xl flex items-baseline gap-4 ${theme === 'dark' ? 'text-[#00fff9]' : 'text-[#ff0055]'}`}>
            <span className="text-[10px] opacity-50">SCORE:</span>
            <span className={`glitch-tear ${theme === 'light' ? 'before:bg-white after:bg-white' : ''}`} data-text={score.toString().padStart(4, '0')}>
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className={`px-6 py-2 border-2 font-pixel text-[10px] uppercase transition-all active:scale-95 ${
            theme === 'dark' 
            ? 'border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff] hover:text-black' 
            : 'border-[#ff0055] text-[#ff0055] hover:bg-[#ff0055] hover:text-white'
          }`}
        >
          {isPaused ? 'RESUME' : 'HALT'}
        </button>
      </div>

      <div 
        className={`relative border-4 overflow-hidden transition-colors ${theme === 'dark' ? 'bg-black border-[#00fff9]/30' : 'bg-slate-100 border-[#ff0055]/30'}`}
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-20">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className={`border-[1px] ${theme === 'dark' ? 'border-[#00fff9]/10' : 'border-[#ff0055]/10'}`} />
          ))}
        </div>

        {/* Trail */}
        {trail.map((segment, i) => (
          <div
            key={`trail-${i}`}
            className="absolute"
            style={{
              left: `${segment.x * (100 / GRID_SIZE)}%`,
              top: `${segment.y * (100 / GRID_SIZE)}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              opacity: (TRAIL_LENGTH - i) / (TRAIL_LENGTH * 2),
              backgroundColor: secondaryColor
            }}
          />
        ))}

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute ${i === 0 ? 'z-10' : ''}`}
            style={{
              left: `${segment.x * (100 / GRID_SIZE)}%`,
              top: `${segment.y * (100 / GRID_SIZE)}%`,
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              backgroundColor: primaryColor,
              boxShadow: i === 0 ? `0 0 15px ${primaryColor}` : 'none',
              opacity: i === 0 ? 1 : 0.6
            }}
          />
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            opacity: [1, 0, 1],
            scale: [1, 1.2, 1]
          }}
          transition={{ repeat: Infinity, duration: 0.1 }}
          className="absolute"
          style={{
            left: `${food.x * (100 / GRID_SIZE)}%`,
            top: `${food.y * (100 / GRID_SIZE)}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            backgroundColor: secondaryColor,
            boxShadow: `0 0 20px ${secondaryColor}`
          }}
        />

        <AnimatePresence>
          {(isGameOver || (isPaused && score === 0)) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-0 flex flex-col items-center justify-center z-20 p-6 text-center ${theme === 'dark' ? 'bg-black/95' : 'bg-white/95'}`}
            >
              {isGameOver ? (
                <>
                  <h2 className={`text-2xl font-pixel mb-4 glitch-tear ${theme === 'light' ? 'before:bg-white after:bg-white' : ''}`} data-text="CRITICAL_FAILURE" style={{ color: secondaryColor }}>CRITICAL_FAILURE</h2>
                  <p className={`text-[10px] font-pixel mb-8`} style={{ color: primaryColor }}>ENTROPY_LEVEL: {score}</p>
                </>
              ) : (
                <h2 className={`text-xl font-pixel mb-8 animate-pulse`} style={{ color: primaryColor }}>AWAITING_INPUT...</h2>
              )}
              <button
                onClick={resetGame}
                className={`px-10 py-4 font-pixel text-[12px] transition-colors shadow-lg active:scale-95 ${
                  theme === 'dark' 
                  ? 'bg-[#00fff9] text-black hover:bg-[#ff00ff] shadow-[#00fff9]/30' 
                  : 'bg-[#ff0055] text-white hover:bg-[#00fff9] hover:text-black shadow-[#ff0055]/30'
                }`}
              >
                {isGameOver ? 'REBOOT_SYS' : 'INIT_PROCESS'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
