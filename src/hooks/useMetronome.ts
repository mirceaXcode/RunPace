import { useState, useRef, useEffect, useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import { MetronomeEngine } from '../engine/MetronomeEngine';
import { DEFAULT_SPM, MIN_SPM, MAX_SPM } from '../constants';

export type SessionState = 'idle' | 'running' | 'paused';

export function useMetronome() {
  const engineRef = useRef<MetronomeEngine | null>(null);
  const [sessionState, setSessionState] = useState<SessionState>('idle');
  const [spm, setSpm] = useState(DEFAULT_SPM);
  const [volume, setVolume] = useState(0.8);

  // Timer state
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Lazily create engine
  useEffect(() => {
    const engine = new MetronomeEngine();
    engine.onBeat = (isAccent: boolean) => {
      if (isAccent) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    };
    engineRef.current = engine;
    return () => {
      engine.destroy();
    };
  }, []);

  // Sync spm to engine
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.spm = spm;
    }
  }, [spm]);

  // Sync volume to engine
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.volume = volume;
    }
  }, [volume]);

  // Timer effect
  useEffect(() => {
    if (sessionState === 'running') {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [sessionState]);

  const start = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.start();
    setElapsedSeconds(0);
    setSessionState('running');
  }, []);

  const pause = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.stop();
    setSessionState('paused');
  }, []);

  const resume = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.start();
    setSessionState('running');
  }, []);

  const finish = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.stop();
    setSessionState('idle');
    setElapsedSeconds(0);
  }, []);

  const incrementSpm = useCallback((delta: number) => {
    setSpm((prev) => Math.min(MAX_SPM, Math.max(MIN_SPM, prev + delta)));
  }, []);

  return {
    sessionState,
    spm,
    volume,
    elapsedSeconds,
    start,
    pause,
    resume,
    finish,
    incrementSpm,
    setSpm,
    setVolume,
  };
}
