const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function createTask(taskText) {
  const li = document.createElement("li");
  li.classList.add("task");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = taskText;

  checkbox.addEventListener("change", () => {
    span.classList.toggle("completed", checkbox.checked);
  });

  const actions = document.createElement("div");
  actions.classList.add("actions");

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  editBtn.addEventListener("click", () => {
    startEditing(li, span, actions, editBtn, deleteBtn);
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });
