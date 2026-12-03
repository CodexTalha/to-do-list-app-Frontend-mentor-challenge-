import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const starterTodos = [
  { id: 1, text: 'Complete online JavaScript course', completed: true },
  { id: 2, text: 'Jog around the park 3x', completed: false },
  { id: 3, text: '10 minutes meditation', completed: false },
  { id: 4, text: 'Read for 1 hour', completed: false },
  { id: 5, text: 'Pick up groceries', completed: false },
  { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false },
];

function TodoItem({ todo, onToggle, onDelete, onEdit, onDragStart, onDrop }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const save = () => {
    const text = draft.trim();
    if (text) onEdit(todo.id, text);
    else setDraft(todo.text);
    setEditing(false);
  };

  return <li className="todo-row" draggable={!editing} onDragStart={(e) => onDragStart(e, todo.id)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => onDrop(e, todo.id)}>
    <button className={`check ${todo.completed ? 'checked' : ''}`} aria-label={todo.completed ? 'Mark active' : 'Mark completed'} onClick={() => onToggle(todo.id)}>{todo.completed && <span>✓</span>}</button>
    {editing ? <input className="edit-input" autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={save} onKeyDown={(e) => { if (e.key === 'Enter') save(); if (e.key === 'Escape') { setDraft(todo.text); setEditing(false); } }} /> : <button className={`todo-text ${todo.completed ? 'completed' : ''}`} onDoubleClick={() => setEditing(true)} onClick={() => onToggle(todo.id)} title="Double-click to edit">{todo.text}</button>}
    <button className="delete" aria-label={`Delete ${todo.text}`} onClick={() => onDelete(todo.id)}>×</button>
  </li>;
}

function App() {
  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('todos')) || starterTodos; } catch { return starterTodos; }
  });
  const [filter, setFilter] = useState('All');
  const [dark, setDark] = useState(() => localStorage.getItem('dark-mode') === 'true');
  const [input, setInput] = useState('');
  const [dragged, setDragged] = useState(null);
  useEffect(() => { localStorage.setItem('todos', JSON.stringify(todos)); }, [todos]);
  useEffect(() => { localStorage.setItem('dark-mode', dark); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);

  const visible = useMemo(() => todos.filter((todo) => filter === 'All' || (filter === 'Active' ? !todo.completed : todo.completed)), [todos, filter]);
  const remaining = todos.filter((todo) => !todo.completed).length;
  const addTodo = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTodos((current) => [{ id: Date.now(), text, completed: false }, ...current]);
    setInput('');
  };
  const reorder = (targetId) => {
    if (!dragged || dragged === targetId) return;
    setTodos((current) => {
      const from = current.findIndex((item) => item.id === dragged);
      const to = current.findIndex((item) => item.id === targetId);
      if (from < 0 || to < 0) return current;
      const next = [...current];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
    setDragged(null);
  };

  return <main className="app-shell">
    <div className="hero" />
    <section className="todo-app" aria-label="To-do list">
      <header className="header"><h1>TODO</h1><button className="theme-toggle" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => setDark(!dark)}>{dark ? '☀' : '☾'}</button></header>
      <form className="new-todo panel" onSubmit={addTodo}><span className="empty-check" /><input aria-label="Create a new todo" placeholder="Create a new todo..." value={input} onChange={(e) => setInput(e.target.value)} /></form>
      <div className="list-card panel">
        <ul>{visible.map((todo) => <TodoItem key={todo.id} todo={todo}
          onToggle={(id) => setTodos((current) => current.map((item) => item.id === id ? { ...item, completed: !item.completed } : item))}
          onDelete={(id) => setTodos((current) => current.filter((item) => item.id !== id))}
          onEdit={(id, text) => setTodos((current) => current.map((item) => item.id === id ? { ...item, text } : item))}
          onDragStart={(e, id) => { setDragged(id); e.dataTransfer.effectAllowed = 'move'; }} onDrop={(_, id) => reorder(id)} />)}</ul>
        <footer className="list-footer"><span>{remaining} items left</span><nav className="filters" aria-label="Filter tasks">{['All', 'Active', 'Completed'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</nav><button className="clear" onClick={() => setTodos((current) => current.filter((item) => !item.completed))}>Clear Completed</button></footer>
      </div>
      <nav className="mobile-filters panel" aria-label="Filter tasks">{['All', 'Active', 'Completed'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</nav>
      <p className="hint">Drag and drop to reorder list</p>
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
