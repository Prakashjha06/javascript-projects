// ==========================================
// TODO APP
// ==========================================

// ==========================================
// 1. TODO DATA
// ==========================================

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ==========================================
// 2. CURRENT FILTER
// ==========================================

let currentFilter = "all";

// ==========================================
// 3. DOM ELEMENTS
// ==========================================

const todoForm = document.getElementById("todoForm");

const todoInput = document.getElementById("todoInput");

const searchInput = document.getElementById("searchInput");

const todoList = document.getElementById("todoList");

const filterButtons = document.querySelectorAll(".filter-btn");

const totalTodos = document.getElementById("totalTodos");

const activeTodos = document.getElementById("activeTodos");

const completedTodos = document.getElementById("completedTodos");

// ==========================================
// 4. SAVE TODOS
// ==========================================

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// ==========================================
// 5. GENERATE UNIQUE ID
// ==========================================

function generateId() {
  if (todos.length === 0) {
    return 1;
  }

  return Math.max(...todos.map((todo) => todo.id)) + 1;
}

// ==========================================
// 6. ADD TODO
// ==========================================

function addTodo(text) {
  const todo = {
    id: generateId(),

    text: text.trim(),

    completed: false,
  };

  todos.push(todo);

  saveTodos();

  renderTodos();

  updateStatistics();
}

// ==========================================
// 7. DELETE TODO
// ==========================================

function deleteTodo(id) {
  todos = todos.filter((todo) => {
    return todo.id !== Number(id);
  });

  saveTodos();

  renderTodos();

  updateStatistics();
}

// ==========================================
// 8. TOGGLE TODO
// ==========================================

function toggleTodo(id) {
  const todo = todos.find((todo) => {
    return todo.id === Number(id);
  });

  if (!todo) {
    return;
  }

  todo.completed = !todo.completed;

  saveTodos();

  renderTodos();

  updateStatistics();
}

// ==========================================
// 9. EDIT TODO
// ==========================================

function editTodo(id) {
  const todo = todos.find((todo) => {
    return todo.id === Number(id);
  });

  if (!todo) {
    return;
  }

  const newText = prompt("Edit your todo:", todo.text);

  if (newText === null) {
    return;
  }

  const updatedText = newText.trim();

  if (updatedText === "") {
    alert("Todo cannot be empty.");

    return;
  }

  todo.text = updatedText;

  saveTodos();

  renderTodos();

  updateStatistics();
}

// ==========================================
// 10. GET FILTERED TODOS
// ==========================================

function getFilteredTodos() {
  let filteredTodos = [...todos];

  // FILTER BY STATUS

  if (currentFilter === "active") {
    filteredTodos = filteredTodos.filter((todo) => {
      return !todo.completed;
    });
  }

  if (currentFilter === "completed") {
    filteredTodos = filteredTodos.filter((todo) => {
      return todo.completed;
    });
  }

  // SEARCH

  const searchText = searchInput.value.toLowerCase().trim();

  if (searchText !== "") {
    filteredTodos = filteredTodos.filter((todo) => {
      return todo.text.toLowerCase().includes(searchText);
    });
  }

  return filteredTodos;
}

// ==========================================
// 11. RENDER TODOS
// ==========================================

function renderTodos() {
  const filteredTodos = getFilteredTodos();

  todoList.innerHTML = "";

  // EMPTY STATE

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `

            <div class="empty-message">

                <h3>
                    No todos found
                </h3>

                <p>
                    Add a task or change your filter.
                </p>

            </div>

        `;

    return;
  }

  // CREATE TODO CARDS

  filteredTodos.forEach((todo) => {
    const todoCard = document.createElement("div");

    todoCard.classList.add("todo-card");

    if (todo.completed) {
      todoCard.classList.add("completed");
    }

    todoCard.innerHTML = `

            <div class="todo-content">

                <input
                    type="checkbox"
                    class="todo-checkbox"
                    data-id="${todo.id}"
                    ${todo.completed ? "checked" : ""}
                >

                <span class="todo-text">
                    ${escapeHTML(todo.text)}
                </span>

            </div>


            <div class="todo-actions">

                <button
                    class="edit-btn"
                    data-id="${todo.id}"
                >
                    Edit
                </button>


                <button
                    class="delete-btn"
                    data-id="${todo.id}"
                >
                    Delete
                </button>

            </div>

        `;

    todoList.appendChild(todoCard);
  });
}

// ==========================================
// 12. ESCAPE HTML
// ==========================================

function escapeHTML(text) {
  const div = document.createElement("div");

  div.textContent = text;

  return div.innerHTML;
}

// ==========================================
// 13. UPDATE STATISTICS
// ==========================================

function updateStatistics() {
  const total = todos.length;

  const completed = todos.filter((todo) => {
    return todo.completed;
  }).length;

  const active = todos.filter((todo) => {
    return !todo.completed;
  }).length;

  totalTodos.textContent = total;

  activeTodos.textContent = active;

  completedTodos.textContent = completed;
}

// ==========================================
// 14. ADD TODO FORM
// ==========================================

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = todoInput.value.trim();

  if (text === "") {
    alert("Please enter a todo.");

    return;
  }

  addTodo(text);

  todoForm.reset();

  todoInput.focus();
});

// ==========================================
// 15. SEARCH TODOS
// ==========================================

searchInput.addEventListener("input", function () {
  renderTodos();
});

// ==========================================
// 16. FILTER BUTTONS
// ==========================================

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    // Remove active class

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    // Add active class

    button.classList.add("active");

    renderTodos();
  });
});

// ==========================================
// 17. TODO ACTIONS
// ==========================================

todoList.addEventListener("click", function (event) {
  const target = event.target;

  // DELETE

  if (target.classList.contains("delete-btn")) {
    deleteTodo(target.dataset.id);

    return;
  }

  // EDIT

  if (target.classList.contains("edit-btn")) {
    editTodo(target.dataset.id);

    return;
  }
});

// ==========================================
// 18. CHECKBOX / COMPLETE TODO
// ==========================================

todoList.addEventListener("change", function (event) {
  const target = event.target;

  if (target.classList.contains("todo-checkbox")) {
    toggleTodo(target.dataset.id);
  }
});

// ==========================================
// 19. INITIAL LOAD
// ==========================================

renderTodos();

updateStatistics();
