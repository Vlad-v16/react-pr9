import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
        t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
      <div>
        <h1>Mini ToDo</h1>
        <input
            value={text}
            onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
        <ul>
          {tasks.map(task => (
              <li key={task.id}>
            <span
                onClick={() => toggleTask(task.id)}
                style={{ textDecoration: task.done ? "line-through" : "none", cursor: "pointer", marginRight: "10px" }}
            >
              {task.text}
            </span>
                <button onClick={() => removeTask(task.id)}>x</button>
              </li>
          ))}
        </ul>
      </div>
  );
}