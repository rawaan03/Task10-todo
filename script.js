const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyMsg = document.getElementById("empty-msg");
const countSpan = document.getElementById("count");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearBtn = document.getElementById("clear-btn");

let tasks = [];
let currentFilter = "all";

function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  if (filteredTasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  filteredTasks.forEach(function (task) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.cursor = "pointer";
    if (task.done) {
      span.classList.add("done");
    }

    span.addEventListener("click", function () {
      task.done = !task.done;
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "حذف";
    delBtn.style.background = "none";
    delBtn.style.border = "none";
    delBtn.style.color = "#ff80ab";
    delBtn.style.cursor = "pointer";

    delBtn.addEventListener("click", function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter(function (t) {
    return !t.done;
  }).length;
  countSpan.textContent = remaining;
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text: text,
    done: false
  });

  taskInput.value = "";
  renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderTasks();
  });
});

clearBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (t) {
    return !t.done;
  });
  renderTasks();
});
