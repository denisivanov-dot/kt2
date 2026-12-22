import { useMutation, useQuery } from "@apollo/client/react";
import { COMPLETE_TASK } from "../graphql/mutations.js";
import { ALL_TASKS } from "../graphql/queries.js";

export default function TaskList() {
  const { data, loading, error, refetch } = useQuery(ALL_TASKS);
  const [completeTask, { loading: completing }] = useMutation(COMPLETE_TASK, {
    refetchQueries: [{ query: ALL_TASKS }],
    awaitRefetchQueries: true,
  });

  if (loading) {
    return <div className="state-panel" role="status"><span className="spinner" /> Загружаем задачи…</div>;
  }

  if (error) {
    return (
      <div className="state-panel error-panel" role="alert">
        <strong>Не удалось загрузить список задач.</strong>
        <span>Проверьте, запущен ли Python GraphQL-сервер.</span>
        <button className="text-button" onClick={() => refetch()}>Повторить запрос</button>
      </div>
    );
  }

  const tasks = data?.allTasks ?? [];
  if (tasks.length === 0) return <div className="state-panel">Пока задач нет. Добавьте первую.</div>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className={`task-card ${task.isCompleted ? "completed" : ""}`} key={task.id}>
          <div className="task-check" aria-hidden="true">{task.isCompleted ? "✓" : ""}</div>
          <div className="task-content">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="task-meta">
              <span className={`category category-${task.category.color}`}>{task.category.name}</span>
              <span>{task.isCompleted ? "Выполнена" : "В работе"}</span>
            </div>
          </div>
          {!task.isCompleted && (
            <button
              className="complete-button"
              disabled={completing}
              onClick={() => completeTask({ variables: { taskId: task.id } }).catch(() => {})}
              aria-label={`Отметить «${task.title}» как выполненную`}
            >
              Готово
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
