class TodoApp {
  constructor() {
    this.tasks = [];
    this.todoList = document.getElementById("todo-list");
    this.todoInput = document.getElementById("todo-input");
    this.addTaskButton = document.getElementById("add-task");

    this.addTaskButton.addEventListener("click", () => this.addTask());
  }

  addTask() {
    const task = this.todoInput.value.trim();
    if (task) {
      this.tasks.push(task);
      this.todoInput.value = "";
      this.renderTasks();
    }
  }

  renderTasks() {
    this.todoList.innerHTML = this.tasks
      .map((task, index) => `<li>${task} <button onclick="app.deleteTask(${index})">Delete</button></li>`)
      .join("");
  }

  deleteTask(index) {
    this.tasks.splice(index, 1);
    this.renderTasks();
  }
}

const app = new TodoApp();