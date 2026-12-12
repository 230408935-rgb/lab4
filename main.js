const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const manager = new TaskManager();

function createButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function createTaskElement(task) {
  const item = document.createElement("div");
  item.classList.add("task");
  if (task.completed) {
    item.classList.add("completed");
  }

  