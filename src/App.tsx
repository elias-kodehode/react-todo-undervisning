import { useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import type { TodoModel } from './models/TodoModel';

export default function App() {
  const [todos, setTodos] = useState<TodoModel[]>([]);

  const addTodo = (text:string) => {
    const newTodo: TodoModel = {
      id: crypto.randomUUID(),
      title: text,
      createdAt: Date.now(),
      priority:0,
      completed: false,
      favourite: false,
      description: ""
    };

    console.log(newTodo);
    setTodos((prev) => [...prev, newTodo]);
  };

  return (
    <div>
      <TodoForm onAddTodoCallback={addTodo}/>
      <TodoList todos={todos}/>
    </div>
  );
}



