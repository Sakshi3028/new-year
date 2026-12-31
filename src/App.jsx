import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import FireworksCanvas from './components/FireworksCanvas.jsx';
import AmbientLayer from './components/AmbientLayer.jsx';
import OpeningIntro from './components/OpeningIntro.jsx';
import TopControls from './components/TopControls.jsx';
import HeroCelebration from './components/HeroCelebration.jsx';
import GoldenHeartsBurst from './components/GoldenHeartsBurst.jsx';
import CelebrationModal from './components/CelebrationModal.jsx';
import WishesSection from './components/WishesSection.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import Footer from './components/Footer.jsx';
import { musicEngine, TRACKS } from './audio/celebrationMusic.js';

function createHeartsBatch(count = 26) {
  const stamp = Date.now();
  return Array.from({ length: count }, (_, i) => ({
    id: `${stamp}-${i}-${Math.random().toString(36).slice(2, 6)}`,
    left: 6 + Math.random() * 88,
    bottom: -4 + Math.random() * 24,
    scale: 0.65 + Math.random() * 1.1,
    rise: 380 + Math.random() * 440,
    drift: (Math.random() - 0.5) * 180,
    rotateStart: (Math.random() - 0.5) * 35,
    rotateEnd: (Math.random() - 0.5) * 90,
    duration: 2.2 + Math.random() * 1.8,
    delay: Math.random() * 0.65,
  }));
}

export default function App() {
  const fireworksRef = useRef(null);
  const [showIntro, setShowIntro] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
  const [customAudioInfo, setCustomAudioInfo] = useState(null); // { url, title }
  const customAudioRef = useRef(null);
  const customAudioUrlRef = useRef(null);
  const [volume, setVolume] = useState(0.78);
  const [showAutoHint, setShowAutoHint] = useState(true);
  const userPausedRef = useRef(false);
  const [isIntense, setIsIntense] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [heartBursts, setHeartBursts] = useState([]);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const intenseTimerRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };

    // Browser autoplay policies require a user gesture before Web Audio plays.
    // Automatically start the joyful soundtrack on the first click/tap/key anywhere
    // unless the user has explicitly paused it.
    const handleFirstGesture = (e) => {
      if (userPausedRef.current || musicEngine.isPlaying) return;
      if (e.target?.closest?.('.music-dock-wrap, .control-pill--music')) return;
      const started = musicEngine.start();
      if (started) {
        setIsPlaying(true);
        setShowAutoHint(false);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      if (intenseTimerRef.current) window.clearTimeout(intenseTimerRef.current);
      if (customAudioRef.current) {
        customAudioRef.current.pause();
        customAudioRef.current = null;
      }
      if (customAudioUrlRef.current) {
        URL.revokeObjectURL(customAudioUrlRef.current);
        customAudioUrlRef.current = null;
      }
      musicEngine.dispose();
    };
  }, []);

  const triggerIntenseSky = useCallback((durationMs = 4500) => {
    setIsIntense(true);
    if (intenseTimerRef.current) window.clearTimeout(intenseTimerRef.current);
    intenseTimerRef.current = window.setTimeout(() => {
      setIsIntense(false);
    }, durationMs);
  }, []);

  const spawnHearts = useCallback(() => {
    const batch = createHeartsBatch(28);
    setHeartBursts((prev) => [...prev.slice(-20), ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((h) => h.id));
      setHeartBursts((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 4800);
  }, []);

  const handleIntroFireworks = useCallback(() => {
    fireworksRef.current?.launchFinale();
    triggerIntenseSky(5500);
  }, [triggerIntenseSky]);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    fireworksRef.current?.launchAt(window.innerWidth * 0.25, window.innerHeight * 0.24);
    fireworksRef.current?.launchAt(window.innerWidth * 0.75, window.innerHeight * 0.24);
  }, []);

  const handleStartWithMusic = useCallback(() => {
    userPausedRef.current = false;
    if (customAudioRef.current) {
      customAudioRef.current.volume = volume;
      customAudioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      const started = musicEngine.start();
      setIsPlaying(Boolean(started));
    }
    setShowAutoHint(false);
  }, [volume]);

  const handleToggleMusic = useCallback(() => {
    if (customAudioRef.current) {
      if (customAudioRef.current.paused) {
        customAudioRef.current.volume = volume;
        customAudioRef.current.play().then(() => {
          userPausedRef.current = false;
          setIsPlaying(true);
          setShowAutoHint(false);
        }).catch(() => {});
      } else {
        customAudioRef.current.pause();
        userPausedRef.current = true;
        setIsPlaying(false);
      }
      return;
    }
    const nowPlaying = musicEngine.toggle();
    userPausedRef.current = !nowPlaying;
    setIsPlaying(Boolean(nowPlaying));
    setShowAutoHint(false);
  }, [volume]);

  const handleNextTrack = useCallback(() => {
    // Switching tracks exits custom MP3 back to built-in New Year tracks
    if (customAudioRef.current) {
      customAudioRef.current.pause();
      customAudioRef.current = null;
      setCustomAudioInfo(null);
      if (customAudioUrlRef.current) {
        URL.revokeObjectURL(customAudioUrlRef.current);
        customAudioUrlRef.current = null;
      }
      const next = musicEngine.currentTrack;
      setCurrentTrack(next);
      userPausedRef.current = false;
      const started = musicEngine.start();
      setIsPlaying(Boolean(started));
      setShowAutoHint(false);
      return;
    }
    const next = musicEngine.nextTrack();
    setCurrentTrack(next);
    if (!musicEngine.isPlaying) {
      userPausedRef.current = false;
      const started = musicEngine.start();
      setIsPlaying(Boolean(started));
      setShowAutoHint(false);
    }
  }, []);

  const handleUploadAudio = useCallback((file) => {
    musicEngine.pause();
    if (customAudioRef.current) {
      customAudioRef.current.pause();
    }
    if (customAudioUrlRef.current) {
      URL.revokeObjectURL(customAudioUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    customAudioUrlRef.current = url;

    const cleanName = file.name.replace(/\.[^/.]+$/, '').slice(0, 26) || 'Custom Song';
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = volume;
    customAudioRef.current = audio;

    setCustomAudioInfo({
      url,
      title: cleanName,
      subtitle: 'Your Custom Song',
    });
    userPausedRef.current = false;
    setShowAutoHint(false);
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [volume]);

  const handleVolumeChange = useCallback((newVol) => {
    setVolume(newVol);
    musicEngine.setVolume(newVol);
    if (customAudioRef.current) {
      customAudioRef.current.volume = newVol;
    }
  }, []);

  const handleCelebrate = useCallback(() => {
    fireworksRef.current?.launchFinale();
    triggerIntenseSky(6000);
    spawnHearts();
    musicEngine.playCelebrationChime();
    window.setTimeout(() => {
      setModalOpen(true);
    }, 340);
  }, [spawnHearts, triggerIntenseSky]);

  const handleCelebrateAgain = useCallback(() => {
    fireworksRef.current?.launchFinale();
    triggerIntenseSky(5500);
    spawnHearts();
    musicEngine.playCelebrationChime();
  }, [spawnHearts, triggerIntenseSky]);

  const handleReplayIntro = useCallback(() => {
    setModalOpen(false);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSkyClick = useCallback((e) => {
    if (showIntro) return;
    // Ignore clicks on interactive controls
    if (e.target.closest('button, a, input, form, .modal-card, .lantern-box, .music-dock-wrap')) return;
    fireworksRef.current?.launchAt(e.clientX, e.clientY);
    musicEngine.playSparklePop();
  }, [showIntro]);

  const handleLanternRelease = useCallback(() => {
    fireworksRef.current?.launchAt(
      window.innerWidth * (0.25 + Math.random() * 0.5),
      window.innerHeight * 0.26
    );
    spawnHearts();
  }, [spawnHearts]);

  return (
    <div className="app-shell" onClick={handleSkyClick}>
      {/* Animated luxury midnight gradient backdrop */}
      <div className="midnight-bg" aria-hidden="true" />

      {/* Realistic HTML5 Canvas fireworks, glitter, stars, confetti & cursor trail */}
      <FireworksCanvas ref={fireworksRef} active intense={isIntense} />

      {/* Ambient aurora orbs, spotlight, twinkling bokeh & floating balloons */}
      <AmbientLayer mouseOffset={mouseOffset} />

      {/* Floating golden hearts burst layer */}
      <GoldenHeartsBurst bursts={heartBursts} />

      {/* Opening midnight countdown animation */}
      <AnimatePresence>
        {showIntro && (
          <OpeningIntro
            key={introKey}
            onTriggerFireworks={handleIntroFireworks}
            onComplete={handleIntroComplete}
            onStartWithMusic={handleStartWithMusic}
          />
        )}
      </AnimatePresence>

      {/* Main celebration experience */}
      {!showIntro && (
        <div className="experience-content">
          <TopControls
            isPlaying={isPlaying}
            onToggleMusic={handleToggleMusic}
            onReplayIntro={handleReplayIntro}
          />
          <main>
            <HeroCelebration mouseOffset={mouseOffset} onCelebrate={handleCelebrate} />
            <WishesSection onLanternRelease={handleLanternRelease} />
          </main>
          <Footer />
          <MusicPlayer
            isPlaying={isPlaying}
            track={customAudioInfo || currentTrack}
            volume={volume}
            onToggle={handleToggleMusic}
            onNextTrack={handleNextTrack}
            onVolumeChange={handleVolumeChange}
            onUploadAudio={handleUploadAudio}
            showAutoHint={showAutoHint}
          />
        </div>
      )}

      {/* Interactive celebration popup message */}
      <CelebrationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onCelebrateAgain={handleCelebrateAgain}
      />
    </div>
  );
}
