"use strict";

const STORAGE_KEY = "lista-zadan.tasks";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskTemplate = document.querySelector("#task-template");
const taskCount = document.querySelector("#task-count");
const emptyState = document.querySelector("#empty-state");
const clearCompletedButton = document.querySelector("#clear-completed");

let tasks = loadTasks();

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!Array.isArray(savedTasks)) {
      return [];
    }

    return savedTasks.filter(
      (task) =>
        task &&
        typeof task.id === "string" &&
        typeof task.text === "string" &&
        typeof task.completed === "boolean"
    );
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createTaskId() {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getTaskCountLabel(openTasks) {
  if (tasks.length === 0) {
    return "Brak zadań";
  }

  if (openTasks === 0) {
    return `Wszystkie zadania wykonane (${tasks.length})`;
  }

  if (openTasks === 1) {
    return "1 zadanie do wykonania";
  }

  const lastTwoDigits = openTasks % 100;
  const lastDigit = openTasks % 10;
  const noun =
    lastTwoDigits >= 12 && lastTwoDigits <= 14
      ? "zadań"
      : lastDigit >= 2 && lastDigit <= 4
        ? "zadania"
        : "zadań";

  return `${openTasks} ${noun} do wykonania`;
}

function renderTasks() {
  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const item = taskTemplate.content.firstElementChild.cloneNode(true);
    const checkbox = item.querySelector(".task-item__checkbox");
    const text = item.querySelector(".task-item__text");
    const deleteButton = item.querySelector(".task-item__delete");

    item.dataset.taskId = task.id;
    item.classList.toggle("task-item--completed", task.completed);
    checkbox.checked = task.completed;
    checkbox.setAttribute(
      "aria-label",
      task.completed
        ? `Oznacz zadanie „${task.text}” jako niewykonane`
        : `Oznacz zadanie „${task.text}” jako wykonane`
    );
    text.textContent = task.text;
    deleteButton.setAttribute("aria-label", `Usuń zadanie „${task.text}”`);

    fragment.append(item);
  });

  taskList.replaceChildren(fragment);

  const openTasks = tasks.filter((task) => !task.completed).length;
  const hasCompletedTasks = tasks.some((task) => task.completed);

  taskCount.textContent = getTaskCountLabel(openTasks);
  emptyState.hidden = tasks.length > 0;
  clearCompletedButton.hidden = !hasCompletedTasks;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (!text) {
    taskInput.focus();
    return;
  }

  tasks.push({
    id: createTaskId(),
    text,
    completed: false
  });

  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput.focus();
});

taskList.addEventListener("change", (event) => {
  if (!event.target.matches(".task-item__checkbox")) {
    return;
  }

  const item = event.target.closest(".task-item");
  const task = tasks.find((currentTask) => currentTask.id === item.dataset.taskId);

  if (task) {
    task.completed = event.target.checked;
    saveTasks();
    renderTasks();
  }
});

taskList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".task-item__delete");

  if (!deleteButton) {
    return;
  }

  const item = deleteButton.closest(".task-item");
  tasks = tasks.filter((task) => task.id !== item.dataset.taskId);
  saveTasks();
  renderTasks();
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

renderTasks();
