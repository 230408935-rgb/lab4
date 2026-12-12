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

   const title = document.createElement("span");
  title.textContent = task.title;

  const toggleBtn = createButton("Toggle", () => {
    manager.toggleTask(task.id);
    renderTasks();
  });

  const deleteBtn = createButton("Delete", () => {
    manager.removeTask(task.id);
    renderTasks();
  });

  item.appendChild(title);
  item.appendChild(toggleBtn);
  item.appendChild(deleteBtn);
  return item;
}

function renderTasks() {
  taskList.textContent = "";
  manager.tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
}

async function loadTasks() {
  statusMessage.textContent = "Loading tasks...";
  loadTasksBtn.disabled = true;
  try {
    const rawTasks = await fetchTasks();
    const parsedTasks = JSON.parse(JSON.stringify(rawTasks));
    const tasks = parsedTasks.map(
      ({ id, title, completed }) => new Task(id, title, completed)
    );

    manager.setTasks(tasks);
    renderTasks();
    statusMessage.textContent = "";
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "Could not load tasks. Please try again.";
  } finally {
    loadTasksBtn.disabled = false;
  }
}

loadTasksBtn.addEventListener("click", loadTasks);