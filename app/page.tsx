'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Gift, Cake, Star, PartyPopper, Music, Crown, Volume2, VolumeX } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Heart,
    title: "Hey Chiku!",
    message: "Aaj ka din bahut khaas hai... kyunki aaj tumhara birthday hai!",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-gradient-to-br from-pink-50 to-rose-50",
    emoji: "💝"
  },
  {
    id: 2,
    icon: Crown,
    title: "Chiku, You're a Queen!",
    message: "Tumhari smile se duniya roshan ho jaati hai... Tum ho toh sab kuch perfect hai!",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
    emoji: "👑"
  },
  {
    id: 3,
    icon: Star,
    title: "Chiku, You're a Star!",
    message: "Tumhari energy aur positivity sabko inspire karti hai... Keep shining bright!",
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-gradient-to-br from-yellow-50 to-orange-50",
    emoji: "⭐"
  },
  {
    id: 4,
    icon: Music,
    title: "Chiku, You Bring the Vibe!",
    message: "Tumhare saath har moment fun aur memorable ban jaata hai... Life mein music tum ho!",
    color: "from-blue-500 to-purple-500",
    bgColor: "bg-gradient-to-br from-blue-50 to-purple-50",
    emoji: "🎵"
  },
  {
    id: 5,
    icon: Cake,
    title: "Make a Wish, Chiku!",
    message: "Aaj tumhara din hai! Jo bhi wish karo, woh zaroor puri ho... Kyunki tum deserve karti ho!",
    color: "from-red-500 to-pink-500",
    bgColor: "bg-gradient-to-br from-red-50 to-pink-50",
    emoji: "🎂"
  },
  {
    id: 6,
    icon: PartyPopper,
    title: "Happy Birthday Chiku!",
    message: "Tumhe duniya ki saari khushiyan mile! Tum hamesha muskurati raho aur chamakti raho! You're the best thing that ever happened!",
    color: "from-pink-500 via-purple-500 to-blue-500",
    bgColor: "bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100",
    emoji: "🎉"
  }
];

export default function BirthdayWish() {
  const [currentStep, setCurrentStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Mark component as mounted
    setMounted(true);
    
    // Set initial window size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });

    // Update on resize
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Initialize audio
    // Change '/birthday-music.mp3' to your music file name in public folder
    audioRef.current = new Audio('/birthday-music.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    
    return () => {
      window.removeEventListener('resize', handleResize);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStart = () => {
    setStarted(true);
    // Start music when user clicks
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err));
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play().catch(err => console.log('Audio play failed:', err));
        setIsMusicPlaying(true);
      }
    }
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData?.icon;

  // Don't render animations until mounted (prevents hydration errors)
  if (!mounted) {
    return null;
  }

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 overflow-hidden relative">
        {/* Floating hearts animation */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400 opacity-20 hidden sm:block"
            initial={{ 
              x: Math.random() * windowSize.width,
              y: windowSize.height + 100,
              scale: Math.random() * 0.5 + 0.5,
              rotate: Math.random() * 360
            }}
            animate={{
              y: -100,
              x: Math.random() * windowSize.width,
              rotate: Math.random() * 360 + 360
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            <Heart size={30} fill="currentColor" />
          </motion.div>
        ))}

        {/* Sparkles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute text-yellow-400 opacity-40 hidden md:block"
            initial={{ 
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
              scale: 0
            }}
            animate={{
              scale: [0, 1, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          >
            <Sparkles size={20} />
          </motion.div>
        ))}

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            duration: 1
          }}
          className="text-center z-10 px-4 max-w-2xl"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <Gift size={windowSize.width < 640 ? 80 : 120} className="mx-auto mb-6 sm:mb-8 text-pink-500 drop-shadow-2xl" />
          </motion.div>
          
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-lg px-2"
            animate={{
              backgroundPosition: ['0%', '100%', '0%']
            }}
            transition={{
              duration: 5,
              repeat: Infinity
            }}
          >
            Something Special Awaits!
          </motion.h1>
          
          <motion.p 
            className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-8 sm:mb-12 font-semibold px-4"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            For the most amazing person...
          </motion.p>
          
          <motion.button
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            whileTap={{ scale: 0.9 }}
            onClick={handleStart}
            className="px-8 sm:px-12 md:px-16 py-4 sm:py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-lg sm:text-xl md:text-2xl font-bold rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all relative overflow-hidden group"
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
              animate={{
                x: ['-100%', '200%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1
              }}
            />
            <span className="relative z-10">Open Your Gift</span>
          </motion.button>

          <motion.div
            className="mt-6 sm:mt-8 text-4xl sm:text-5xl md:text-6xl"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity
            }}
          >
            💖
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex items-center justify-center ${currentStepData.bgColor} transition-all duration-1000 overflow-hidden relative p-4`}>
      {/* Music Toggle Button */}
      {started && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className="fixed top-4 right-4 z-50 p-3 sm:p-4 bg-white/90 backdrop-blur-lg rounded-full shadow-xl hover:shadow-2xl transition-all"
        >
          {isMusicPlaying ? (
            <Volume2 size={24} className="text-pink-500" />
          ) : (
            <VolumeX size={24} className="text-gray-400" />
          )}
        </motion.button>
      )}
      {/* Animated background particles */}
      {[...Array(windowSize.width < 768 ? 10 : 20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/30 backdrop-blur-sm hidden sm:block"
          style={{
            width: Math.random() * 100 + 30,
            height: Math.random() * 100 + 30,
          }}
          initial={{ 
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
          }}
          animate={{
            x: Math.random() * windowSize.width,
            y: Math.random() * windowSize.height,
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}

      {/* Floating emojis */}
      {[...Array(windowSize.width < 768 ? 5 : 10)].map((_, i) => (
        <motion.div
          key={`emoji-${i}`}
          className="absolute text-2xl sm:text-3xl md:text-4xl hidden sm:block"
          initial={{ 
            x: Math.random() * windowSize.width,
            y: windowSize.height + 50,
            rotate: 0
          }}
          animate={{
            y: -50,
            rotate: 360
          }}
          transition={{
            duration: Math.random() * 8 + 8,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          {currentStepData.emoji}
        </motion.div>
      ))}

      <div className="max-w-3xl w-full z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            transition={{ 
              duration: 0.5,
              type: "spring",
              stiffness: 200
            }}
            className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 text-center border-2 sm:border-4 border-white/50"
          >
            {/* Icon with animation */}
            <motion.div
              initial={{ scale: 0, rotate: -360 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2
              }}
              className="mb-6 sm:mb-8"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className={`inline-block p-4 sm:p-6 md:p-8 rounded-full bg-gradient-to-r ${currentStepData.color} shadow-2xl`}
              >
                <Icon size={windowSize.width < 640 ? 50 : windowSize.width < 768 ? 60 : 80} className="text-white" strokeWidth={2.5} />
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 md:mb-8 bg-gradient-to-r ${currentStepData.color} bg-clip-text text-transparent drop-shadow-lg px-2`}
            >
              {currentStepData.title}
            </motion.h2>

            {/* Message */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 mb-6 sm:mb-8 md:mb-12 leading-relaxed font-medium px-2"
            >
              {currentStepData.message}
            </motion.p>

            {/* Emoji decoration */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, type: "spring" }}
              className="text-3xl sm:text-4xl md:text-5xl mb-6 sm:mb-8"
            >
              {currentStepData.emoji}{currentStepData.emoji}{currentStepData.emoji}
            </motion.div>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 md:mb-10">
              {steps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`h-2 sm:h-3 md:h-4 rounded-full transition-all duration-300 ${
                    index === currentStep 
                      ? `w-8 sm:w-12 md:w-16 bg-gradient-to-r ${currentStepData.color} shadow-lg` 
                      : 'w-2 sm:w-3 md:w-4 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Next button */}
            {currentStep < steps.length - 1 ? (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNext}
                className={`px-8 sm:px-10 md:px-12 py-3 sm:py-4 md:py-5 bg-gradient-to-r ${currentStepData.color} text-white text-lg sm:text-xl md:text-2xl font-bold rounded-full shadow-2xl hover:shadow-2xl transition-all relative overflow-hidden group w-full sm:w-auto`}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0"
                  animate={{
                    x: ['-100%', '200%']
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 0.5
                  }}
                />
                <span className="relative z-10">Next</span>
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-4 sm:mb-6"
                >
                  🎉🎂🎈
                </motion.div>
                <motion.p 
                  className="text-lg sm:text-xl md:text-2xl text-gray-700 font-bold mb-3 sm:mb-4 px-2"
                  animate={{
                    scale: [1, 1.05, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                >
                  Chiku, have the most amazing birthday ever!
                </motion.p>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 italic px-2">
                  You deserve all the happiness in the world!
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Confetti effect on last step */}
        {currentStep === steps.length - 1 && (
          <>
            {[...Array(windowSize.width < 768 ? 50 : 100)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full"
                style={{
                  background: ['#ec4899', '#8b5cf6', '#3b82f6', '#f59e0b', '#ef4444', '#10b981'][i % 6],
                  left: '50%',
                  top: '10%',
                }}
                initial={{ 
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 0
                }}
                animate={{
                  x: (Math.random() - 0.5) * (windowSize.width < 768 ? 600 : 1200),
                  y: Math.random() * (windowSize.width < 768 ? 500 : 1000),
                  opacity: 0,
                  scale: [0, 1.5, 0],
                  rotate: Math.random() * 720
                }}
                transition={{
                  duration: 3,
                  delay: Math.random() * 0.5,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
