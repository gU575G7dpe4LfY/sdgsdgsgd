import React, { useEffect, useRef } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { MatrixText } from './components/MatrixText';
import { EntryScreen } from './components/EntryScreen';

function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [showEntry, setShowEntry] = React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);

  useEffect(() => {
    // Activation optimisée du son
    const enableAudio = async () => {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const audioContext = new AudioContext();
          if (audioContext.state === 'suspended') {
            await audioContext.resume();
          }
        }
      } catch (error) {
        console.log('Audio setup:', error);
      }
    };

    enableAudio();
  }, []);

  const handleEnter = () => {
    setIsTransitioning(true);
    // Transition optimisée
    setTimeout(() => {
      setShowEntry(false);
      setIsTransitioning(false);
    }, 800);
  };

  const videoUrl = "/TikDownloader.io_7294631664083275013_hd.mp4";

  if (showEntry) {
    return (
      <>
        <EntryScreen onEnter={handleEnter} />
        {/* Transition overlay optimisée */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-800 ease-out
          ${isTransitioning 
            ? 'bg-gradient-to-b from-green-400/10 via-black to-green-400/10 opacity-0 scale-105' 
            : 'bg-black opacity-100 scale-100'}
        `} />
      </>
    );
  }

  return (
    <div 
      ref={appRef}
      className={`
        min-h-screen bg-black overflow-hidden relative antialiased professional-shadow gpu-accelerated
        transition-all duration-800 ease-out
        ${isTransitioning ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}
      `}
    >
      <VideoBackground videoUrl={videoUrl} />
      
      {/* Overlay optimisé pour le contraste */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30 pointer-events-none z-5" />
      
      {/* Particules Matrix réduites */}
      <div className="absolute inset-0 pointer-events-none z-5">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute text-green-400/60 font-mono text-sm animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 2}s`
            }}
          >
            {['0', '1', 'X', '#'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center z-10 p-4 gpu-accelerated">
        <MatrixText />
      </div>
      
      {/* Texte Arasaka optimisé */}
      <div className="absolute bottom-8 right-8 select-none z-20">
        <div className="relative will-change-transform">
          {/* Texte principal optimisé */}
          <div className="relative z-10">
            <p className="relative text-base md:text-lg bg-black/30 backdrop-blur-sm rounded px-2 py-1
                           border border-green-400/30
                           font-bold font-mono text-white
                           tracking-[0.2em] transition-all duration-200 ease-out
                           will-change-transform"
               style={{
                 textShadow: '0 0 8px #00FF41, 0 0 16px #00FF41'
               }}>
              To the Arasaka tower.
            </p>
          </div>
        </div>
      </div>
      
      {/* Indicateur optimisé */}
      <div className="absolute bottom-4 left-4 z-20 opacity-70 hover:opacity-100 transition-all duration-500">
        <div className="text-green-400 text-xs font-mono tracking-wider">
          matrix site v0.3 beta
        </div>
      </div>
    </div>
  );
}

export default App;