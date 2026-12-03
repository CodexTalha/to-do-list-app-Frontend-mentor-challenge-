const STORAGE_KEY = 'daylight-todos-v1';
const THEME_KEY = 'daylight-theme-v1';
const starterTodos = [
  { id: 'welcome-1', text: 'Review my priorities for today', completed: true },
  { id: 'welcome-2', text: 'Take a proper lunch break', completed: false },
  { id: 'welcome-3', text: 'Finish the thing I have been putting off', completed: false },
];

const list = document.querySelector('#todo-list');
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const filterButtons = [...document.querySelectorAll('.filter-button')];
const emptyState = document.querySelector('#empty-state');
const toast = document.querySelector('#toast');
let todos = loadTodos();
let filter = 'all';
let draggedId = null;
let deletedTodo = null;
let toastTimer;

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : starterTodos;
  } catch {
    return starterTodos;
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  const visibleTodos = todos.filter((todo) => filter === 'all' || (filter === 'active' ? !todo.completed : todo.completed));
  const remaining = todos.filter((todo) => !todo.completed).length;
  const completed = todos.length - remaining;
  list.replaceChildren(...visibleTodos.map(createTodoRow));

  document.querySelector('#items-left').textContent = remaining;
  document.querySelector('#task-count').textContent = `${todos.length} ${todos.length === 1 ? 'task' : 'tasks'}`;
  document.querySelector('#progress-label').textContent = `${completed} of ${todos.length} complete`;
  const percent = todos.length ? Math.round((completed / todos.length) * 100) : 0;
  document.querySelector('#progress-fill').style.width = `${percent}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', percent);
  document.querySelector('#clear-completed').disabled = completed === 0;

  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  emptyState.hidden = visibleTodos.length > 0;
  if (!todos.length) {
    document.querySelector('#empty-title').textContent = 'A fresh start.';
    document.querySelector('#empty-copy').textContent = 'Add a task above and make today yours.';
  } else if (!visibleTodos.length) {
    document.querySelector('#empty-title').textContent = filter === 'active' ? 'All caught up.' : 'Nothing checked off yet.';
    document.querySelector('#empty-copy').textContent = filter === 'active' ? 'Enjoy the breathing room.' : 'Complete a task and it will appear here.';
  }
}

function createTodoRow(todo) {
  const row = document.createElement('li');
  row.className = `todo-row${todo.completed ? ' is-complete' : ''}`;
  row.dataset.id = todo.id;
  row.draggable = true;

  const dragHandle = document.createElement('span');
  dragHandle.className = 'drag-handle';
  dragHandle.setAttribute('aria-hidden', 'true');
  dragHandle.textContent = '⠿';

  const check = document.createElement('button');
  check.type = 'button';
  check.className = 'check-button';
  check.setAttribute('aria-label', todo.completed ? `Mark ${todo.text} active` : `Complete ${todo.text}`);
  check.setAttribute('aria-pressed', String(todo.completed));
  check.innerHTML = '<span aria-hidden="true">✓</span>';
  check.addEventListener('click', () => toggleTodo(todo.id));

  const text = document.createElement('button');
  text.type = 'button';
  text.className = 'todo-text';
  text.textContent = todo.text;
  text.title = 'Double-click to edit';
  text.addEventListener('click', () => toggleTodo(todo.id));
  text.addEventListener('dblclick', () => beginEdit(row, todo));

  const edit = document.createElement('button');
  edit.type = 'button';
  edit.className = 'row-action edit-action';
  edit.setAttribute('aria-label', `Edit ${todo.text}`);
  edit.title = 'Edit task';
  edit.textContent = '✎';
  edit.addEventListener('click', () => beginEdit(row, todo));

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'row-action delete-action';
  remove.setAttribute('aria-label', `Delete ${todo.text}`);
  remove.title = 'Delete task';
  remove.textContent = '×';
  remove.addEventListener('click', () => deleteTodo(todo.id));

  row.append(dragHandle, check, text, edit, remove);
  row.addEventListener('dragstart', (event) => {
    draggedId = todo.id;
    row.classList.add('is-dragging');
    event.dataTransfer.effectAllowed = 'move';
  });
  row.addEventListener('dragend', () => row.classList.remove('is-dragging'));
  row.addEventListener('dragover', (event) => event.preventDefault());
  row.addEventListener('drop', (event) => {
    event.preventDefault();
    reorderTodos(todo.id);
  });
  return row;
}

function beginEdit(row, todo) {
  if (todo.completed) return;
  const field = document.createElement('input');
  field.className = 'edit-field';
  field.value = todo.text;
  field.maxLength = 120;
  const original = row.querySelector('.todo-text');
  original.replaceWith(field);
  row.draggable = false;
  field.focus();
  field.select();

  const finish = (save) => {
    if (!field.isConnected) return;
    const text = field.value.trim();
    if (save && text) {
      todo.text = text;
      saveTodos();
    }
    render();
  };
  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
  field.addEventListener('blur', () => finish(true));
}

function toggleTodo(id) {
  todos = todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
  saveTodos();
  render();
}

function deleteTodo(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index < 0) return;
  deletedTodo = [{ todo: todos[index], index }];
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
  showToast('Task removed');
}

function reorderTodos(targetId) {
  if (!draggedId || draggedId === targetId) return;
  const from = todos.findIndex((todo) => todo.id === draggedId);
  const to = todos.findIndex((todo) => todo.id === targetId);
  if (from < 0 || to < 0) return;
  const [moved] = todos.splice(from, 1);
  todos.splice(to, 0, moved);
  draggedId = null;
  saveTodos();
  render();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  document.querySelector('#toast-message').textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => { toast.hidden = true; deletedTodo = null; }, 5000);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  todos.unshift({ id: crypto.randomUUID(), text, completed: false });
  input.value = '';
  saveTodos();
  render();
  input.focus();
});

filterButtons.forEach((button) => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  render();
}));

document.querySelector('#clear-completed').addEventListener('click', () => {
  deletedTodo = todos.map((todo, index) => ({ todo, index })).filter(({ todo }) => todo.completed);
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
  showToast('Completed tasks cleared');
});

document.querySelector('#undo-delete').addEventListener('click', () => {
  if (deletedTodo?.length) {
    deletedTodo.forEach(({ todo, index }) => todos.splice(Math.min(index, todos.length), 0, todo));
    saveTodos();
    render();
  }
  toast.hidden = true;
  deletedTodo = null;
  window.clearTimeout(toastTimer);
});

document.querySelector('#theme-toggle').addEventListener('click', (event) => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  const button = event.currentTarget;
  button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  button.querySelector('img').src = dark ? './images/icon-sun.svg' : './images/icon-moon.svg';
});

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'dark') {
  document.documentElement.dataset.theme = 'dark';
  document.querySelector('#theme-toggle').setAttribute('aria-label', 'Switch to light theme');
  document.querySelector('#theme-toggle img').src = './images/icon-sun.svg';
}

render();
