import React, { useState, useEffect, useCallback } from 'react';

// --- CONFIGURATION ---
const THANKS_MESSAGE =
  "Thank you so much for giving me the opportunity to be part of the newly promoted project under Namami Gange Mission. I truly appreciate your trust and guidance. I am committed to giving my best and contributing sincerely to the success of this initiative.";

const PROFILES = [
  {
    name: "Ias S. N. Tripathi",
    role: "Director General, IIPA",
    thoughts:
      "S. N. Tripathi Sir is widely respected at IIPA for his visionary leadership and strong commitment to public administration. Under his guidance, IIPA has continued to strengthen its role in capacity building and knowledge development. Sir’s clarity of thought, disciplined approach, and encouraging nature inspire everyone to work with greater dedication.",
    image: "https://fwainternational.org/wp-content/uploads/2021/12/S-N-Tripathi.jpg", // Placeholder Image for Prof. S. N. Tripathi
  },
  {
    name: "Prof. Charru Malhotra",
    role: "Professor, e-Governance and ICT",
    thoughts:
      "Prof. Charru Malhotra is one of the most respected experts in the field of E-Governance and ICT at IIPA. Her clarity of teaching, practical insights, and deep understanding of digital transformation make learning truly engaging. She inspires participants to adopt technology with purpose, innovation, and responsibility.",
    image: "https://pbs.twimg.com/profile_images/1317083547719540736/i1H9o16A_400x400.jpg", // Placeholder Image for Prof. Charru Malhotra
  },
];

// --- UTILITY COMPONENTS ---

// 1. Confetti Component (Pure CSS/JS Simulation)
const Confetti = ({ active }) => {
  if (!active) return null;

  const confettoStyles = [];
  const colors = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#ff00ff', '#00ffff']; // Added more vibrant colors
  const particleCount = 100; // Adjusted for performance while keeping the effect

  for (let i = 0; i < particleCount; i++) {
    const size = Math.random() * 8 + 4;
    const initialVX = (Math.random() - 0.5) * 50; // Horizontal velocity variation
    const initialVY = -(Math.random() * 30 + 30); // Vertical velocity for the burst
    
    // Generate a random ID for unique animation keyframes
    const id = `confetto-${i}`;

    // Define the custom burst animation for this specific particle
    const customKeyframes = `
      @keyframes burst-${id} {
        0% { transform: scale(0) translate(0, 0); opacity: 1; }
        50% { transform: scale(1) translate(${initialVX}vw, ${initialVY}vh) rotate(360deg); opacity: 1; }
        100% { transform: scale(0.5) translateY(120vh) rotate(720deg); opacity: 0; }
      }
    `;

    const style = {
      position: 'absolute',
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      left: `50%`, // Start from the center
      top: `100%`, // Start below the viewport
      opacity: Math.random() + 0.5,
      // Use the custom-generated burst animation
      animation: `burst-${id} ${Math.random() * 2 + 1}s cubic-bezier(0.1, 0.9, 0.2, 1.2) forwards`,
      zIndex: 50,
    };
    confettoStyles.push(
      <React.Fragment key={i}>
        <style>{customKeyframes}</style>
        <div style={style} className="rounded-full shadow-lg" />
      </React.Fragment>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Fallback general style for better browser compatibility */}
      <style>{`
        /* General keyframe (less dynamic, but good for simple fall) */
        @keyframes sway {
          0% { transform: translateX(-5vw) rotate(0deg); }
          50% { transform: translateX(5vw) rotate(180deg); }
          100% { transform: translateX(-5vw) rotate(360deg); }
        }
      `}</style>
      {confettoStyles}
    </div>
  );
};

// 2. Custom Hook for Typing Animation
const useTypingEffect = (text, speed = 40) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!isTyping) return;

    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.substring(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
    }
  }, [displayedText, text, speed, isTyping]);

  return { displayedText, isComplete: !isTyping };
};

// --- SCREENS ---

// 3. Welcome Screen
const WelcomeScreen = ({ onComplete }) => {
  const { displayedText, isComplete } = useTypingEffect(THANKS_MESSAGE);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showButton, setShowButton] = useState(false);
  
  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => setShowButton(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isComplete]);

  const handleTextClick = () => {
    if (isComplete && !showConfetti) {
      // Small blast on text click
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    }
  };
  
  const handleProceedClick = () => {
    // 1. Trigger the large confetti burst
    setShowConfetti(true); 
    
    // 2. Navigate after a short delay to let the animation start
    setTimeout(() => {
        // Clear confetti and navigate
        setShowConfetti(false);
        onComplete();
    }, 500); // 500ms delay for the animation start
  };


  return (
    <div className="flex flex-col items-center justify-start h-screen p-4 sm:p-6 bg-gray-50">
      <Confetti active={showConfetti} />
      
      {/* 1. Typing Text (Always visible, near the top) */}
      <div className="transition-opacity duration-500 opacity-100 mt-20 md:mt-32">
        <div
          className={`max-w-4xl text-center text-xl sm:text-3xl md:text-5xl lg:text-6xl font-normal text-blue-700 transition-transform duration-500 ease-in-out font-script ${
            isComplete ? 'cursor-pointer hover:scale-[1.01]' : ''
          }`}
          onClick={handleTextClick}
        >
          <p className="whitespace-pre-wrap leading-relaxed">
            {displayedText}
            {/* Typing Cursor */}
            {!isComplete && (
              <span className="animate-pulse inline-block w-1 sm:w-2 bg-blue-700 h-6 sm:h-10 ml-1 align-middle"></span>
            )}
          </p>
        </div>
      </div>
      
      {/* 2. Spacer (Takes up available vertical space to push the button down) */}
      <div className="flex-grow flex items-center justify-center">

        {/* 3. The button content (Centered vertically by the flex container above) */}
        <div
          className={`transition-all duration-700 ${
            showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <button
            onClick={handleProceedClick}
            className="px-6 py-2 sm:px-8 sm:py-3 bg-indigo-600 text-white text-base sm:text-xl font-semibold rounded-full shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition duration-300 ease-in-out"
          >
            <span className="inline-flex items-center">
              Proceed to Thank You Page
              <svg className="w-4 h-4 sm:w-5 sm:h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. Main Content Screen
const MainContent = ({ onComplete }) => {
  const [isRibbonOpen, setIsRibbonOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleRibbonClick = () => {
    if (!isRibbonOpen) {
      setIsRibbonOpen(true);
      setShowConfetti(true); // Cracker effect on ribbon pull
      setTimeout(() => setShowConfetti(false), 2500);
    }
  };

  const ProfileCard = ({ profile }) => (
    // Adjusted padding, rounded, and text sizes for better mobile look
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl transform transition-transform duration-500 hover:scale-[1.02] ">
      <div className="flex flex-col items-center mb-4">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-20 h-20 sm:w-28 sm:h-28 object-cover rounded-full ring-4 ring-blue-500 mb-3"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/150x150/065f46/ffffff?text=User"; // Fallback
          }}
        />
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center">{profile.name}</h2>
        <p className="text-xs sm:text-sm text-blue-600 font-medium text-center">{profile.role}</p>
      </div>
      {/* Reduced border width and adjusted text size for mobile */}
      <blockquote className="italic text-gray-600 border-l-2 sm:border-l-4 border-blue-400 pl-3 sm:pl-4 py-2 text-sm sm:text-base">
        "{profile.thoughts}"
      </blockquote>
    </div>
  );

  return (
    // Adjusted padding for mobile
    <div className="relative min-h-screen p-4 sm:p-8 bg-gradient-to-br from-green-50 to-indigo-100 flex flex-col items-center">
      <Confetti active={showConfetti} />
      <h1 className="text-3xl md:text-5xl font-normal text-gray-800 mb-8 sm:mb-10 text-center font-script">
        Honoring the Visionaries
      </h1>

      <div
        className={`w-full max-w-2xl mb-12 sm:mb-16 transition-all duration-1000 ease-in-out ${
          isRibbonOpen ? 'opacity-0 translate-y-[-100px] h-0' : 'opacity-100 translate-y-0 h-auto'
        }`}
      >
        <div
          onClick={handleRibbonClick}
          // --- REFACTORED RIBBON STYLING FOR RESPONSIVENESS ---
          // Adjusted padding and font size for small screens
          className="cursor-pointer relative py-3 px-6 sm:py-5 sm:px-12 bg-red-700 text-white text-shadow-sm flex items-center justify-center
                     shadow-lg hover:scale-[1.03] transition-transform duration-300 transform rounded-sm
                     before:content-[''] before:absolute before:left-[-1rem] sm:before:left-[-1.5rem] before:top-0 before:w-4 sm:before:w-6 before:h-full before:bg-red-800 before:clip-path-left-fold
                     after:content-[''] after:absolute after:right-[-1rem] sm:after:right-[-1.5rem] after:top-0 after:w-4 sm:after:w-6 after:h-full after:bg-red-800 after:clip-path-right-fold
                     "
        >
          {/* Inner Layer for gradient/emboss effect */}
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-red-600/50 to-red-800/50 rounded-sm"></div>
          
          {/* Adjusted text size for responsiveness */}
          <span className="relative z-10 text-shadow-md text-white text-base sm:text-2xl lg:text-3xl leading-tight font-bold whitespace-nowrap">PULL THE RIBBON TO REVEAL GRATITUDE</span>
          
          {/* Decorative stitching effect */}
          <div className="absolute inset-0 z-20 pointer-events-none border-2 border-dashed border-white/50 m-1 rounded-sm"></div>
        </div>
      </div>

      <div
        className={`w-full max-w-5xl grid gap-6 sm:gap-8 transition-all duration-1000 ${
          isRibbonOpen
            // Always one column on small screens, two columns on medium screens and up
            ? 'grid-cols-1 md:grid-cols-2 opacity-100 translate-y-0'
            : 'opacity-0 translate-y-20 h-0'
        }`}
      >
        {isRibbonOpen && PROFILES.map((p) => <ProfileCard key={p.name} profile={p} />)}
      </div>

      {isRibbonOpen && (
        <button
          onClick={onComplete}
          className="mt-12 sm:mt-16 px-6 py-2 sm:px-8 sm:py-3 bg-green-600 text-white text-base sm:text-xl font-semibold rounded-full shadow-lg hover:bg-green-700 transform hover:scale-105 transition duration-300 ease-in-out animate-bounce"
        >
          Final Thank You!
        </button>
      )}
    </div>
  );
};

// 5. Final Thank You Screen
const FinalThankYou = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-900 text-white">
      <div className="relative text-center">
        <h1
          // Adjusted font size for mobile
          className={`text-5xl sm:text-6xl md:text-8xl font-black text-yellow-400 mb-4 transition-all duration-1000 ${
            isAnimating ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          THANK YOU
        </h1>
        <p
          // Adjusted font size for mobile
          className={`text-xl sm:text-2xl md:text-4xl font-medium text-gray-300 transition-all duration-1000 delay-500 ${
            isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          With Sincere Gratitude
        </p>

        <div className="mt-8 sm:mt-10">
            <p className={`text-sm sm:text-lg text-indigo-300 font-mono transition-opacity duration-1000 delay-1000 ${
            isAnimating ? 'opacity-100' : 'opacity-0'
          }`}>
              - A Dedicated Member of the Namami Gange Mission Team
            </p>
        </div>

        {/* Floating Emojis Animation */}
        <style>{`
            .floating-emoji {
                position: absolute;
                font-size: 1.5rem; /* Smaller on mobile */
                animation: floatUp 4s linear infinite;
                z-index: 10;
            }
            @media (min-width: 640px) { /* sm breakpoint */
              .floating-emoji {
                font-size: 2rem;
              }
            }
            @keyframes floatUp {
                0% { transform: translateY(0vh); opacity: 1; }
                100% { transform: translateY(-100vh); opacity: 0; }
            }
        `}</style>
        {/* Adjusted left/top positions to better suit a responsive layout, using percentages */}
        <span className="floating-emoji top-[85%] left-[5%]" style={{ animationDelay: '0s' }}>🙏</span>
        <span className="floating-emoji top-[60%] right-[5%]" style={{ animationDelay: '1s' }}>🌟</span>
        <span className="floating-emoji top-[70%] left-[25%]" style={{ animationDelay: '2s' }}>💚</span>
        <span className="floating-emoji top-[50%] right-[30%]" style={{ animationDelay: '3s' }}>🚀</span>
      </div>
    </div>
  );
};

// 6. Main App Component
const App = () => {
  const [page, setPage] = useState('welcome'); // 'welcome', 'profiles', 'final_thank_you'

  const navigateTo = useCallback((nextPage) => {
    setPage(nextPage);
    // Scroll to top for the new "page" effect
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  let content;
  switch (page) {
    case 'profiles':
      content = <MainContent onComplete={() => navigateTo('final_thank_you')} />;
      break;
    case 'final_thank_you':
      content = <FinalThankYou />;
      break;
    case 'welcome':
    default:
      content = <WelcomeScreen onComplete={() => navigateTo('profiles')} />;
  }

  // Inject Google Font and custom CSS for the ribbon's shape
  return (
    <div className="min-h-screen antialiased transition-colors duration-500" style={{ fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
        .font-script {
          font-family: 'Great Vibes', cursive;
          line-height: 1.2;
        }
        .text-shadow-md {
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5), -1px -1px 2px rgba(255,255,255,0.2);
        }
        /* Custom CSS for the fixed ribbon shape using clip-path on pseudo-elements */
        .clip-path-left-fold {
            clip-path: polygon(100% 0, 100% 100%, 0% 50%);
        }
        .clip-path-right-fold {
            clip-path: polygon(0% 0, 0% 100%, 100% 50%);
        }
      `}</style>
      {content}
    </div>
  );
};

export default App;