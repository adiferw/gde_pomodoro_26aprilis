import { useState, useEffect, useRef, useCallback } from 'react';
import { playBeep } from '../utils/audio';
import { loadFromStorage, saveToStorage } from '../utils/storage';

export const MODES = {
  work:  { label: 'FÓKUSZ IDŐ',    key: 'work' },
  break: { label: 'RÖVID SZÜNET',  key: 'break' },
  long:  { label: 'HOSSZÚ SZÜNET', key: 'long' },
};

const DEFAULT_SETTINGS = { work: 25, break: 5, long: 15, cycles: 4 };
const DEFAULT_STATS    = { completed: 0, focusMinutes: 0, streak: 0 };

export function usePomodoro() {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...loadFromStorage('pomodoro_settings'),
  }));

  const [stats, setStats] = useState(() => ({
    ...DEFAULT_STATS,
    ...loadFromStorage('pomodoro_stats'),
  }));

  const [mode, setMode]           = useState('work');
  const [running, setRunning]     = useState(false);
  const [remaining, setRemaining] = useState(settings.work * 60);
  const [total, setTotal]         = useState(settings.work * 60);
  const [session, setSession]     = useState(0); // completed work sessions in current cycle
  const [notification, setNotification] = useState('Készen áll. Nyomd meg a lejátszást a kezdéshez.');

  const intervalRef     = useRef(null);
  const startTimeRef    = useRef(null);
  const startRemainingRef = useRef(null);

  // Persist settings & stats
  useEffect(() => { saveToStorage('pomodoro_settings', settings); }, [settings]);
  useEffect(() => { saveToStorage('pomodoro_stats', stats); }, [stats]);

  const getDurationForMode = useCallback((m, s = settings) => {
    return (m === 'work' ? s.work : m === 'break' ? s.break : s.long) * 60;
  }, [settings]);

  const notify = useCallback((msg) => setNotification(msg), []);

  const stopTimer = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const applyMode = useCallback((newMode, overrideSettings) => {
    stopTimer();
    setMode(newMode);
    const dur = getDurationForMode(newMode, overrideSettings);
    setRemaining(dur);
    setTotal(dur);
  }, [stopTimer, getDurationForMode]);

  const switchMode = useCallback((newMode) => {
    applyMode(newMode);
    notify(`Módot váltottál: ${MODES[newMode].label}`);
  }, [applyMode, notify]);

  const sessionComplete = useCallback(() => {
    stopTimer();
    playBeep();

    if (mode === 'work') {
      setStats(prev => {
        const next = {
          ...prev,
          completed: prev.completed + 1,
          focusMinutes: prev.focusMinutes + settings.work,
        };
        return next;
      });

      setSession(prev => {
        const next = prev + 1;
        if (next >= settings.cycles) {
          setStats(s => ({ ...s, streak: s.streak + 1 }));
          notify('🍅 Ciklus kész! Hosszú szünet következik.');
          setTimeout(() => { setSession(0); applyMode('long'); }, 300);
        } else {
          notify('Munkaidő lejárt! Rövid szünet jön.');
          setTimeout(() => applyMode('break'), 300);
        }
        return next >= settings.cycles ? 0 : next;
      });
    } else {
      notify('Szünet vége! Ideje dolgozni.');
      setTimeout(() => applyMode('work'), 300);
    }
  }, [mode, settings, stopTimer, applyMode, notify]);

  // Timer tick using timestamp-based accuracy
  const startTimer = useCallback(() => {
    startTimeRef.current    = Date.now();
    startRemainingRef.current = remaining;
    setRunning(true);
    notify('Időzítő fut...');

    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const next    = Math.max(0, startRemainingRef.current - Math.round(elapsed));
      setRemaining(next);
      if (next <= 0) sessionComplete();
    }, 250);
  }, [remaining, notify, sessionComplete]);

  const toggleTimer = useCallback(() => {
    if (running) {
      stopTimer();
      notify('Szüneteltetve.');
    } else {
      startTimer();
    }
  }, [running, stopTimer, startTimer, notify]);

  const resetTimer = useCallback(() => {
    stopTimer();
    const dur = getDurationForMode(mode);
    setRemaining(dur);
    setTotal(dur);
    notify('Visszaállítva.');
  }, [stopTimer, mode, getDurationForMode, notify]);

  const skipSession = useCallback(() => {
    stopTimer();
    setRemaining(0);
    sessionComplete();
  }, [stopTimer, sessionComplete]);

  const updateSetting = useCallback((key, value) => {
    const val = parseInt(value, 10);
    setSettings(prev => {
      const next = { ...prev, [key]: val };
      // If not running and the changed key affects current mode, update timer
      if (!running) {
        const modeKey = mode === 'work' ? 'work' : mode === 'break' ? 'break' : 'long';
        if (key === modeKey) {
          const dur = (mode === 'work' ? next.work : mode === 'break' ? next.break : next.long) * 60;
          setRemaining(dur);
          setTotal(dur);
        }
      }
      return next;
    });
  }, [running, mode]);

  // Cleanup on unmount
  useEffect(() => () => clearInterval(intervalRef.current), []);

  return {
    mode, running, remaining, total, session, notification, settings, stats,
    switchMode, toggleTimer, resetTimer, skipSession, updateSetting,
  };
}
