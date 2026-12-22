import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  return (
    <main className="page-shell">
      <header className="hero">
        <div className="hero-mark" aria-hidden="true">✓</div>
        <div>
          <p className="eyebrow">TASK MANAGER · GRAPHQL</p>
          <h1>Менеджер задач</h1>
          <p className="hero-copy">Соберите дела в одном месте и отмечайте выполненное.</p>
        </div>
      </header>

      <section className="panel create-panel" aria-labelledby="create-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">НОВАЯ ЗАДАЧА</p>
            <h2 id="create-heading">Что нужно сделать?</h2>
          </div>
          <span className="sparkle" aria-hidden="true">✦</span>
        </div>
        <TaskForm />
      </section>

      <section className="tasks-section" aria-labelledby="tasks-heading">
        <div className="section-heading list-heading">
          <div>
            <p className="eyebrow">ВАШ ПЛАН</p>
            <h2 id="tasks-heading">Все задачи</h2>
          </div>
        </div>
        <TaskList />
      </section>
      <footer>Данные загружаются из Strawberry GraphQL через Apollo Client.</footer>
    </main>
  );
}
