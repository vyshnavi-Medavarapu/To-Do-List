

let todos = JSON.parse(localStorage.getItem("todos")) || [];

let currentFilter = "all";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");


function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


function renderTodos() {

  todoList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter(todo => !todo.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter(todo => todo.completed);
  }

  filteredTodos.forEach(todo => {

    const li = document.createElement("li");

    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    li.dataset.id = todo.id;

    li.innerHTML = `
      <span>${todo.text}</span>

      <div class="actions">
        <button class="complete-btn">
          ${todo.completed ? "Undo" : "Done"}
        </button>

        <button class="edit-btn">Edit</button>

        <button class="delete-btn">Delete</button>
      </div>
    `;

    todoList.appendChild(li);
  });
}



todoForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const text = todoInput.value.trim();

  if (!text) return;

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);

  saveTodos();

  renderTodos();

  todoInput.value = "";
});

// ===============================
// EVENT DELEGATION
// ===============================

todoList.addEventListener("click", function (e) {

  const target = e.target;

  const li = target.closest(".todo-item");

  if (!li) return;

  const id = Number(li.dataset.id);

  
  if (target.classList.contains("delete-btn")) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();

    renderTodos();
  }

  
  if (target.classList.contains("complete-btn")) {

    todos = todos.map(todo => {

      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed
        };
      }

      return todo;
    });

    saveTodos();

    renderTodos();
  }

  
  if (target.classList.contains("edit-btn")) {

    const todo = todos.find(todo => todo.id === id);

    const updatedText = prompt("Edit your task:", todo.text);

    if (updatedText === null) return;

    todo.text = updatedText.trim();

    saveTodos();

    renderTodos();
  }
});


filterButtons.forEach(button => {

  button.addEventListener("click", function () {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderTodos();
  });
});


renderTodos();