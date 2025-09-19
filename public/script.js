// Kleine Todo-App: speichert Aufgaben in localStorage
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

const STORAGE_KEY = "todo.tasks.v1";
let state = {
  filter: "all", // 'all' | 'open' | 'done'
  tasks: loadTasks()
};

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
}

function addTask(title) {
  state.tasks.push({ id: crypto.randomUUID(), title, done: false, createdAt: Date.now() });
  saveTasks(); render();
}

function toggleTask(id) {
  const t = state.tasks.find(t => t.id === id);
  if (t) { t.done = !t.done; saveTasks(); render(); }
}

function removeTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveTasks(); render();
}

function clearDone() {
  state.tasks = state.tasks.filter(t => !t.done);
  saveTasks(); render();
}

function setFilter(f) {
  state.filter = f;
  $$(".filters button").forEach(b => b.classList.toggle("active", b.dataset.filter === f));
  render();
}

function filteredTasks() {
  switch (state.filter) {
    case "open": return state.tasks.filter(t => !t.done);
    case "done": return state.tasks.filter(t => t.done);
    default: return state.tasks;
  }
}

function render() {
  const list = $("#task-list");
  list.innerHTML = "";
  for (const t of filteredTasks()) {
    const li = document.createElement("li");
    li.className = "task" + (t.done ? " done" : "");
    li.innerHTML = `
      <input type="checkbox" ${t.done ? "checked" : ""} aria-label="Als erledigt markieren" />
      <div class="title">${escapeHTML(t.title)}</div>
      <div class="actions">
        <button class="remove" aria-label="Aufgabe löschen">Löschen</button>
      </div>
    `;
    const [cb, , actions] = li.children;
    cb.addEventListener("change", () => toggleTask(t.id));
    actions.querySelector(".remove").addEventListener("click", () => removeTask(t.id));
    list.appendChild(li);
  }
  $("#clear-done").disabled = !state.tasks.some(t => t.done);
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;","\"":"&quot;"
  })[c]);
}

document.addEventListener("DOMContentLoaded", () => {
  // Init
  render();
  // Form
  $("#new-task-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#task-input");
    const title = input.value.trim();
    if (title) { addTask(title); input.value = ""; input.focus(); }
  });
  // Filter
  $$(".filters button").forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });
  // Clear done
  $("#clear-done").addEventListener("click", clearDone);
});
