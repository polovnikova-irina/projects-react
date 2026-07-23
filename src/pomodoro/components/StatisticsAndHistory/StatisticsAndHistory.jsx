import './statisticsAndHistory.css';

export const StatisticsAndHistory = ({ sessions, tasks }) => {
  const today = new Date();

  const isToday = (sessionDate) => {
    const date = new Date(sessionDate);

    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const todaySessions = sessions.filter((session) => isToday(session.completedAt));

  const completedTasks = tasks.filter((task) => task.completed);
  const activeTasks = tasks.filter((task) => !task.completed);

  const formatSessionTime = (time) =>
    new Date(time).toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <section className="statistics">
      <h3 className="statistics__title">Статистика</h3>

      <div className="statistics__cards">
        <article className="statistics__card">
          <strong className="statistics__value">{todaySessions.length}</strong>
          <span className="statistics__label">Сегодня сессий</span>
        </article>

        <article className="statistics__card">
          <strong className="statistics__value">{sessions.length}</strong>
          <span className="statistics__label">Всего сессий</span>
        </article>

        <article className="statistics__card">
          <strong className="statistics__value">{completedTasks.length}</strong>
          <span className="statistics__label">Выполнено задач</span>
        </article>

        <article className="statistics__card">
          <strong className="statistics__value">{activeTasks.length}</strong>
          <span className="statistics__label">Активных задач</span>
        </article>
      </div>

      <div className="statistics__history">
        <h3 className="statistics__history-title">История</h3>

        {sessions.length > 0 ? (
          <ul className="statistics__list">
            {sessions.map((s) => (
              <li className="statistics__item" key={s.id}>
                <div className="statistics__item-main">
                  <p className="statistics__task-name">{s.taskName}</p>
                  <p className="statistics__time">
                    {formatSessionTime(s.startedAt)} - {formatSessionTime(s.completedAt)}
                  </p>
                </div>

                <p className="statistics__duration">{s.duration} мин</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="statistics__empty">Нет завершённых сессий</p>
        )}
      </div>
    </section>
  );
};

export default StatisticsAndHistory;
