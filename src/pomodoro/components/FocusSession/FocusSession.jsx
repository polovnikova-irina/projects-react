import { useEffect, useRef, useState } from 'react';
import './focusSession.css';

const phaseTitle = {
  focus: 'Фокус-сессия',
  shortBreak: 'Короткий перерыв',
  longBreak: 'Длинный перерыв',
};

export const FocusSession = ({ selectedTask, setSessions, sessions, settings }) => {
  const [second, setSecond] = useState(settings.focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState('focus');

  const timeIdRef = useRef(null);
  const taskRef = useRef(null);
  const startedAtRef = useRef(null);

  const duration = {
    focus: settings.focusDuration * 60,
    shortBreak: settings.shortBreakDuration * 60,
    longBreak: settings.longBreakDuration * 60,
  };

  useEffect(() => {
    if (!isRunning) {
      setSecond(duration[phase]);
    }
  }, [settings.focusDuration, settings.shortBreakDuration, settings.longBreakDuration]);

  useEffect(() => {
    if (!selectedTask) {
      setIsRunning(false);
      taskRef.current = null;
      startedAtRef.current = null;
      setPhase('focus');
      setSecond(duration.focus);
    }
  }, [selectedTask]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timeId = setInterval(() => {
      setSecond((prevSecond) => {
        if (prevSecond <= 0) {
          return 0;
        } else {
          return prevSecond - 1;
        }
      });
    }, 1000);

    timeIdRef.current = timeId;

    return () => {
      clearInterval(timeIdRef.current);
      timeIdRef.current = null;
    };
  }, [isRunning]);

  const handleFocusComplete = () => {
    if (!taskRef.current) {
      return;
    }

    const taskName = taskRef.current.name;

    setSessions((prevSessions) => [
      ...prevSessions,
      {
        id: Date.now(),
        taskName,
        duration: settings.focusDuration,
        startedAt: startedAtRef.current,
        completedAt: new Date(),
      },
    ]);

    const nextPhase = getNextBreakPhase();

    setPhase(nextPhase);
    setSecond(duration[nextPhase]);
    startedAtRef.current = null;

    if (settings.autoStartBreak) {
      setIsRunning(true);
    }
  };

  const handleBreakComplete = () => {
    setPhase('focus');
    setSecond(duration.focus);

    if (settings.autoStartFocus && selectedTask) {
      taskRef.current = selectedTask;
      startedAtRef.current = new Date();
      setIsRunning(true);
    } else {
      taskRef.current = null;
    }
  };

  const getNextBreakPhase = () => {
    const countFocusSession = sessions.length + 1;

    return countFocusSession % settings.sessionsBeforeLongBreak === 0 ? 'longBreak' : 'shortBreak';
  };

  useEffect(() => {
    if (second !== 0) {
      return;
    }

    setIsRunning(false);

    if (phase === 'focus') {
      handleFocusComplete();
    } else {
      handleBreakComplete();
    }
  }, [second, phase]);

  const handleStartClick = () => {
    if (!selectedTask) {
      return;
    }

    if (!taskRef.current) {
      taskRef.current = selectedTask;
    }

    if (!startedAtRef.current) {
      startedAtRef.current = new Date();
    }

    setIsRunning(true);
  };

  const handleStopClick = () => {
    setIsRunning(false);
  };

  const handleResetClick = () => {
    setIsRunning(false);
    taskRef.current = null;
    startedAtRef.current = null;
    setSecond(duration[phase]);
  };

  const handleSkipClick = () => {
    setIsRunning(false);
    taskRef.current = null;
    startedAtRef.current = null;

    const nextPhase = phase === 'focus' ? 'shortBreak' : 'focus';

    setPhase(nextPhase);
    setSecond(duration[nextPhase]);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secondsLeft = seconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(secondsLeft).padStart(2, '0')}`;
  };

  return (
    <section className="focus-session">
      <div className="focus-session__content">
        <p className="focus-session__phase">{phaseTitle[phase]}</p>

        {!selectedTask ? (
          <p className="focus-session__empty">Выберите задачу</p>
        ) : (
          <div className="focus-session__task">
            <p className="focus-session__task-name">{selectedTask.name}</p>

            {selectedTask.description && (
              <p className="focus-session__task-description">{selectedTask.description}</p>
            )}
          </div>
        )}

        <p className="focus-session__timer">{formatTime(second)}</p>

        <div className="focus-session__actions">
          <button
            className="focus-session__button focus-session__button--primary"
            onClick={handleStartClick}
            disabled={!selectedTask}
          >
            Старт
          </button>

          <button
            className="focus-session__button focus-session__button--primary"
            onClick={handleStopClick}
          >
            Пауза
          </button>

          <button className="focus-session__button" onClick={handleResetClick}>
            Сброс
          </button>

          <button
            className="focus-session__button focus-session__button--secondary"
            onClick={handleSkipClick}
          >
            Пропустить
          </button>
        </div>

        <p className="focus-session__completed">Сессий завершено: {sessions.length}</p>
      </div>
    </section>
  );
};

export default FocusSession;
