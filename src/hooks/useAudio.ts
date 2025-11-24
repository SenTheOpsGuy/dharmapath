import { useState, useEffect, useCallback, useRef } from 'react';
import { getAudioManager } from '../utils/audioManager';
import { useSettingsStore } from '../store/settingsStore';
import type { MantraAudio } from '../types';

/**
 * Custom hook for audio playback
 */
export function useAudio() {
  const audioManager = useRef(getAudioManager());
  const { preferences } = useSettingsStore();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(audioManager.current.getVolume());
  const [currentTrack, setCurrentTrack] = useState<MantraAudio | null>(null);

  useEffect(() => {
    const manager = audioManager.current;

    // Set up callbacks
    manager.onPlay(() => setIsPlaying(true));
    manager.onPause(() => setIsPlaying(false));
    manager.onEnd(() => {
      setIsPlaying(false);
      setCurrentTime(0);
    });
    manager.onTimeUpdate((time, dur) => {
      setCurrentTime(time);
      setDuration(dur);
    });

    // Update current track
    const updateTrack = () => {
      setCurrentTrack(manager.getCurrentTrack());
    };

    const interval = setInterval(updateTrack, 500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const play = useCallback(async (mantraId: string) => {
    if (!preferences.audio_enabled) {
      console.log('Audio is disabled in settings');
      return;
    }

    try {
      await audioManager.current.play(mantraId);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  }, [preferences.audio_enabled]);

  const pause = useCallback(() => {
    audioManager.current.pause();
  }, []);

  const stop = useCallback(() => {
    audioManager.current.stop();
    setCurrentTrack(null);
    setCurrentTime(0);
  }, []);

  const toggle = useCallback(() => {
    audioManager.current.toggle();
  }, []);

  const setVolume = useCallback((vol: number) => {
    audioManager.current.setVolume(vol);
    setVolumeState(vol);
  }, []);

  const seek = useCallback((time: number) => {
    audioManager.current.seek(time);
  }, []);

  const preload = useCallback(async (mantraId: string) => {
    await audioManager.current.preload(mantraId);
  }, []);

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    currentTrack,
    play,
    pause,
    stop,
    toggle,
    setVolume,
    seek,
    preload,
    isEnabled: preferences.audio_enabled,
  };
}

/**
 * Hook to get all available mantras
 */
export function useMantras() {
  const audioManager = useRef(getAudioManager());
  const mantras = audioManager.current.getAllMantras();

  return {
    mantras,
    getMantraById: (id: string) => audioManager.current.getMantraById(id),
  };
}

/**
 * Hook for audio player with specific mantra
 */
export function useMantraPlayer(mantraId: string) {
  const { play, pause, isPlaying, currentTime, duration, volume, setVolume, seek } = useAudio();
  const { getMantraById } = useMantras();

  const mantra = getMantraById(mantraId);
  const isCurrentlyPlaying = isPlaying && mantra;

  const playThis = useCallback(() => {
    play(mantraId);
  }, [play, mantraId]);

  return {
    mantra,
    isPlaying: isCurrentlyPlaying,
    currentTime,
    duration,
    volume,
    play: playThis,
    pause,
    setVolume,
    seek,
  };
}
