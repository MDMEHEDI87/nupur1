import { useCallback, useEffect, useRef, useState } from 'react';

export interface AudioController {
  isMusicPlaying: boolean;
  isMuted: boolean;
  toggleMusic: () => void;
  toggleMute: () => void;
  playClickSfx: () => void;
  playTransitionSfx: () => void;
  playCelebrationSfx: () => void;
  resetAudio: () => void;
}

const GARDEN_CHORDS = [
  [220.0, 261.63, 329.63, 440.0], // Am7
  [174.61, 220.0, 261.63, 349.23], // Fmaj7
  [146.83, 220.0, 261.63, 329.63], // Dm9
  [164.81, 196.0, 246.94, 329.63], // Em7
];

export function useAudio(): AudioController {
  const ctxRef = useRef<AudioContext | null>(null);
  const padTimerRef = useRef<number | null>(null);
  const chordStepRef = useRef<number>(0);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const getContext = useCallback((): AudioContext | null => {
    try {
      if (typeof window === 'undefined') return null;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume().catch(() => {});
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playNote = useCallback(
    (
      freq: number,
      duration: number,
      peakGain: number,
      type: OscillatorType = 'sine',
      delay = 0
    ) => {
      if (isMuted) return;
      const ctx = getContext();
      if (!ctx) return;

      try {
        const start = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1150, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.05);
      } catch {
        // Graceful no-op if audio hardware is unavailable
      }
    },
    [getContext, isMuted]
  );

  const stopPadLoop = useCallback(() => {
    if (padTimerRef.current !== null) {
      window.clearInterval(padTimerRef.current);
      padTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    stopPadLoop();
    if (!isMusicPlaying || isMuted) return;

    const triggerChord = () => {
      const chord = GARDEN_CHORDS[chordStepRef.current % GARDEN_CHORDS.length];
      chordStepRef.current += 1;
      chord.forEach((freq, idx) => {
        playNote(freq, 4.4, 0.015, 'sine', idx * 0.22);
      });
    };

    triggerChord();
    padTimerRef.current = window.setInterval(triggerChord, 4100);

    return stopPadLoop;
  }, [isMusicPlaying, isMuted, playNote, stopPadLoop]);

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying((prev) => {
      const next = !prev;
      if (next && isMuted) {
        setIsMuted(false);
      }
      return next;
    });
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const playClickSfx = useCallback(() => {
    if (!isMusicPlaying || isMuted) return;
    playNote(523.25, 0.2, 0.014, 'sine', 0);
  }, [isMusicPlaying, isMuted, playNote]);

  const playTransitionSfx = useCallback(() => {
    if (!isMusicPlaying || isMuted) return;
    playNote(392.0, 0.42, 0.014, 'sine', 0);
    playNote(587.33, 0.55, 0.012, 'sine', 0.1);
  }, [isMusicPlaying, isMuted, playNote]);

  const playCelebrationSfx = useCallback(() => {
    if (isMuted || !isMusicPlaying) return;
    playNote(440.0, 0.55, 0.018, 'triangle', 0);
    playNote(554.37, 0.65, 0.018, 'sine', 0.12);
    playNote(659.25, 0.8, 0.018, 'sine', 0.24);
    playNote(880.0, 1.0, 0.016, 'sine', 0.36);
  }, [isMusicPlaying, isMuted, playNote]);

  const resetAudio = useCallback(() => {
    stopPadLoop();
    setIsMusicPlaying(false);
  }, [stopPadLoop]);

  useEffect(() => {
    return () => {
      stopPadLoop();
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, [stopPadLoop]);

  return {
    isMusicPlaying,
    isMuted,
    toggleMusic,
    toggleMute,
    playClickSfx,
    playTransitionSfx,
    playCelebrationSfx,
    resetAudio,
  };
}
