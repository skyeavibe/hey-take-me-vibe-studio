import { useCallback, useRef } from 'react';

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(frequency, duration, type = 'sine') {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

export function useSound() {
  const unlocked = useRef(false);

  const unlock = useCallback(() => {
    if (!unlocked.current && audioCtx.state === 'suspended') {
      audioCtx.resume();
      unlocked.current = true;
    }
  }, []);

  const playClick = useCallback(() => {
    unlock();
    playTone(660, 0.08, 'sine');
    setTimeout(() => playTone(880, 0.06, 'sine'), 60);
  }, [unlock]);

  const playHover = useCallback(() => {
    unlock();
    playTone(440, 0.05, 'sine');
  }, [unlock]);

  const playSwoosh = useCallback(() => {
    unlock();
    playTone(300, 0.15, 'triangle');
    setTimeout(() => playTone(500, 0.1, 'triangle'), 80);
  }, [unlock]);

  return { playClick, playHover, playSwoosh };
}
