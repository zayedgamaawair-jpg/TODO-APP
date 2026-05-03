let tasks = JSON.parse(localStorage.getItem("tasks")) || [
  { taskName: "Gym", taskDesc: "Play cardio", taskStatus: true },
  { taskName: "Cinema", taskDesc: "Watch movie", taskStatus: true },
  { taskName: "Study", taskDesc: "Do math homework", taskStatus: true },
];

let tableBody = document.querySelector("tbody");

let taskNameInput = document.getElementById("taskName");
let taskDescInput = document.getElementById("taskDescription");
let addBtn = document.getElementById("addTask");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function display(data = tasks) {
  tableBody.innerHTML = "";

  data.forEach((task, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${task.taskName}</td>
        <td>${task.taskDesc}</td>
        <td>${task.taskStatus ? "Done" : "Waiting"}</td>
        <td>
          <button onclick="toggleStatus(${index})">Toggle</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

addBtn.onclick = function () {
  if (taskNameInput.value === "" || taskDescInput.value === "") return;

  tasks.push({
    taskName: taskNameInput.value,
    taskDesc: taskDescInput.value,
    taskStatus: false,
  });

  save();
  display();

  taskNameInput.value = "";
  taskDescInput.value = "";
};

function toggleStatus(index) {
  tasks[index].taskStatus = !tasks[index].taskStatus;
  save();
  display();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  save();
  display();
}

document.getElementById("All").onclick = function () {
  display();
};

document.getElementById("Completed").onclick = function () {
  display(tasks.filter((t) => t.taskStatus));
};

document.getElementById("Waiting").onclick = function () {
  display(tasks.filter((t) => !t.taskStatus));
};

display();
