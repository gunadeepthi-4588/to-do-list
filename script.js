const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const dateInput = document.getElementById("todo-date");
const timeInput = document.getElementById("todo-time");
const list = document.getElementById("todo-list");
const itemCount = document.getElementById("item-count");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = Array.from(document.querySelectorAll(".filter"));

let todos = [];
let currentFilter = "all";

const formatDue = (date, time) => {
  if (!date && !time) return "";
  if (date && time) return `${date} ${time}`;
  if (date) return date;
  return time;
};

const render = () => {
  list.innerHTML = "";

  const filtered = todos.filter((todo) => {
    if (currentFilter === "active") return !todo.done;
    if (currentFilter === "done") return todo.done;
    return true;
  });

  filtered.forEach((todo) => {
    const item = document.createElement("li");
    item.className = `todo-item${todo.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.textContent = todo.text;

    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = todo.dueLabel;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => removeTodo(todo.id));

    if (todo.dueLabel) {
      item.append(checkbox, text, meta, removeBtn);
    } else {
      item.append(checkbox, text, removeBtn);
    }
    list.appendChild(item);
  });

  itemCount.textContent = String(todos.length);
};

const addTodo = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return;
  const dueLabel = formatDue(dateInput.value, timeInput.value);

  todos.unshift({
    id: crypto.randomUUID(),
    text: trimmed,
    done: false,
    dueLabel,
  });

  render();
};

const toggleTodo = (id) => {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  render();
};

const removeTodo = (id) => {
  todos = todos.filter((todo) => todo.id !== id);
  render();
};

const clearCompleted = () => {
  todos = todos.filter((todo) => !todo.done);
  render();
};

const setFilter = (filter) => {
  currentFilter = filter;
  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === filter);
  });
  render();
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(input.value);
  input.value = "";
  dateInput.value = "";
  timeInput.value = "";
  input.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

render();
