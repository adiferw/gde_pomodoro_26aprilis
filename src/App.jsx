import React from 'react';
import './App.css';
import { usePomodoro, MODES } from './hooks/usePomodoro';
import ModeTabs    from './components/Timer/ModeTabs';
import TimerRing   from './components/Timer/TimerRing';
import SessionDots from './components/Timer/SessionDots';
import Controls    from './components/Timer/Controls';
import Stats       from './components/Stats/Stats';
import Settings    from './components/Settings/Settings';

export default function App() {
  const {
    mode, running, remaining, total,
    session, notification, settings, stats,
    switchMode, toggleTimer, resetTimer, skipSession, updateSetting,
  } = usePomodoro();

  return (
    <div className={`app app--${mode}`}>
      <header className="app-header">
        <h1 className="app-title">Pomodoro időzítő</h1>
      </header>

      <main className="app-main">
        <ModeTabs activeMode={mode} onSwitch={switchMode} />

        <section className="timer-section" aria-label="Időzítő">
          <TimerRing
            remaining={remaining}
            total={total}
            mode={mode}
            modeLabel={MODES[mode].label}
          />
          <SessionDots completed={session} total={settings.cycles} />
        </section>

        <p className="notification-bar" role="status" aria-live="polite">
          {notification}
        </p>

        <Controls
          running={running}
          onToggle={toggleTimer}
          onReset={resetTimer}
          onSkip={skipSession}
        />

        <Stats
          completed={stats.completed}
          focusMinutes={stats.focusMinutes}
          streak={stats.streak}
        />

        <Settings settings={settings} onUpdate={updateSetting} />
      </main>
    </div>
  );
}
