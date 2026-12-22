import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { CREATE_TASK } from "../graphql/mutations.js";
import { ALL_TASKS } from "../graphql/queries.js";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [createTask, { loading, error }] = useMutation(CREATE_TASK, {
    refetchQueries: [{ query: ALL_TASKS }],
    awaitRefetchQueries: true,
  });

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (cleanTitle.length < 3) return;

    try {
      await createTask({ variables: { title: cleanTitle } });
      setTitle("");
    } catch {
      // Apollo exposes the request error below the form.
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-title">Название задачи</label>
      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Например, подготовить презентацию"
        minLength={3}
        maxLength={120}
        required
      />
      <button className="primary-button" disabled={loading || title.trim().length < 3}>
        {loading ? "Добавляем…" : "Добавить задачу"}
      </button>
      {error && <p className="form-error" role="alert">Не удалось создать задачу. Проверьте соединение и попробуйте ещё раз.</p>}
    </form>
  );
}
