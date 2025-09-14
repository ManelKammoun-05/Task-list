const taskInput = document.querySelector("#newtask input");
const taskSection = document.querySelector('.tasks');
const addBtn = document.querySelector("#push");

// === Ajouter une tâche avec Enter ===
taskInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    createTask();
  }
});

// === Ajouter une tâche avec le bouton ===
addBtn.addEventListener("click", createTask);

function createTask() {
  if (taskInput.value.trim().length === 0) {
    alert("The task field is blank. Enter a task name and try again");
    return;
  }

  // Créer l'élément tâche
  const taskDiv = document.createElement("div");
  taskDiv.classList.add("task");

  taskDiv.innerHTML = `
    <label class="taskname">
      <input type="checkbox">
      <p>${taskInput.value}</p>
    </label>
    <div class="delete">
      <i class="uil uil-trash"></i>
    </div>
  `;

  // Ajout au conteneur
  taskSection.appendChild(taskDiv);

  // Vider l'input
  taskInput.value = "";

  // Gestion du scroll
  taskSection.offsetHeight >= 300
    ? taskSection.classList.add("overflow")
    : taskSection.classList.remove("overflow");

  // === Événements ===
  // checkbox
  const checkbox = taskDiv.querySelector("input[type='checkbox']");
  checkbox.addEventListener("change", function () {
    const taskItem = taskDiv.querySelector("p");
    if (this.checked) {
      taskItem.classList.add("checked");
    } else {
      taskItem.classList.remove("checked");
    }
  });

  // delete
  const deleteBtn = taskDiv.querySelector(".delete");
  deleteBtn.addEventListener("click", () => {
    taskDiv.remove();
  });
}
