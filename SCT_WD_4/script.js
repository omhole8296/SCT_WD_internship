const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;

  if (!taskText) {
    alert("Please enter a task");
    return;
  }

  // ❌ Prevent past date & time
  if (date && time) {
    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (selectedDateTime < now) {
      alert("You cannot add a task with past date & time");
      return;
    }
  }

  const li = document.createElement("li");

  const info = document.createElement("div");
  info.className = "task-info";

  const title = document.createElement("strong");
  title.textContent = taskText;

  const dateTime = document.createElement("small");
  dateTime.textContent =
    date || time ? `📅 ${date || ""} ⏰ ${time || ""}` : "";

  info.append(title, dateTime);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  // ✅ Complete
  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔️";
  completeBtn.className = "complete-btn";
  completeBtn.title = "Mark Completed";
  completeBtn.onclick = () => li.classList.toggle("completed");

  // ✏️ Edit
  const editBtn = document.createElement("button");
  editBtn.innerHTML = "✏️";
  editBtn.className = "edit-btn";
  editBtn.title = "Edit Task";
  editBtn.onclick = () => {
    const updated = prompt("Edit task", title.textContent);
    if (updated) title.textContent = updated;
  };

  // 🗑 Delete
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "🗑️";
  deleteBtn.className = "delete-btn";
  deleteBtn.title = "Delete Task";
  deleteBtn.onclick = () => li.remove();

  actions.append(completeBtn, editBtn, deleteBtn);
  li.append(info, actions);
  taskList.appendChild(li);

  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
}
