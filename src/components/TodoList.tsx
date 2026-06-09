import type { TodoModel } from '../models/TodoModel';

export default function TodoList({todos}:{todos:TodoModel[]}) {
  return (
    <div>
      {todos.map((t) => (
        <p key={t.id}>{t.title}</p>
      ))}
    </div>
  );
}