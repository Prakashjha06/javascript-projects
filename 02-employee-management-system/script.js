// ==========================================
// EMPLOYEE MANAGEMENT SYSTEM
// ==========================================

// ==========================================
// 1. EMPLOYEE DATA
// ==========================================

let employees = JSON.parse(localStorage.getItem("employees")) || [
  {
    id: 1,
    name: "Prakash",
    role: "Developer",
    department: "IT",
    salary: 45000,
  },
  {
    id: 2,
    name: "Rahul",
    role: "Designer",
    department: "UI/UX",
    salary: 40000,
  },
  {
    id: 3,
    name: "Amit",
    role: "Developer",
    department: "IT",
    salary: 55000,
  },
  {
    id: 4,
    name: "Sneha",
    role: "HR",
    department: "Human Resources",
    salary: 38000,
  },
];

// ==========================================
// 2. SAVE EMPLOYEES
// ==========================================

function saveEmployees() {
  localStorage.setItem("employees", JSON.stringify(employees));
}

// ==========================================
// 3. GENERATE UNIQUE ID
// ==========================================

function generateId() {
  if (employees.length === 0) {
    return 1;
  }

  return Math.max(...employees.map((employee) => employee.id)) + 1;
}

// ==========================================
// 4. FIND EMPLOYEE
// ==========================================

function findEmployeeById(id) {
  return employees.find((employee) => employee.id === Number(id));
}

// ==========================================
// 5. ADD EMPLOYEE
// ==========================================

function addEmployee(name, role, department, salary) {
  const newEmployee = {
    id: generateId(),

    name: name.trim(),

    role: role.trim(),

    department: department.trim(),

    salary: Number(salary),
  };

  employees.push(newEmployee);

  saveEmployees();

  renderEmployees();

  updateStatistics();

  updateRoleFilter();
}

// ==========================================
// 6. DELETE EMPLOYEE
// ==========================================

function deleteEmployee(id) {
  const employee = findEmployeeById(id);

  if (!employee) {
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to delete ${employee.name}?`,
  );

  if (!confirmed) {
    return;
  }

  employees = employees.filter((employee) => employee.id !== Number(id));

  saveEmployees();

  renderEmployees();

  updateStatistics();

  updateRoleFilter();
}

// ==========================================
// 7. UPDATE EMPLOYEE
// ==========================================

function updateEmployee(id, updates) {
  const index = employees.findIndex((employee) => employee.id === Number(id));

  if (index === -1) {
    return;
  }

  employees[index] = {
    ...employees[index],
    ...updates,
  };

  saveEmployees();

  renderEmployees();

  updateStatistics();

  updateRoleFilter();
}

// ==========================================
// 8. SEARCH EMPLOYEES
// ==========================================

function searchEmployees(searchText) {
  const text = searchText.toLowerCase().trim();

  if (text === "") {
    return employees;
  }

  return employees.filter((employee) => {
    return (
      employee.name.toLowerCase().includes(text) ||
      employee.role.toLowerCase().includes(text) ||
      employee.department.toLowerCase().includes(text)
    );
  });
}

// ==========================================
// 9. FILTER BY ROLE
// ==========================================

function filterByRole(role) {
  if (role === "all") {
    return employees;
  }

  return employees.filter((employee) => employee.role === role);
}

// ==========================================
// 10. FILTER BY SALARY
// ==========================================

function filterBySalary(minSalary) {
  return employees.filter((employee) => employee.salary >= Number(minSalary));
}

// ==========================================
// 11. TOTAL SALARY
// ==========================================

function calculateTotalSalary(employeeList = employees) {
  return employeeList.reduce((total, employee) => {
    return total + employee.salary;
  }, 0);
}

// ==========================================
// 12. AVERAGE SALARY
// ==========================================

function calculateAverageSalary(employeeList = employees) {
  if (employeeList.length === 0) {
    return 0;
  }

  return calculateTotalSalary(employeeList) / employeeList.length;
}

// ==========================================
// 13. RENDER EMPLOYEES
// ==========================================

function renderEmployees(employeeList = employees) {
  const employeeContainer = document.getElementById("employeeList");

  employeeContainer.innerHTML = "";

  // EMPTY STATE

  if (employeeList.length === 0) {
    employeeContainer.innerHTML = `
            <div class="empty-message">

                <h3>No Employees Found</h3>

                <p>
                    Add an employee or change your search.
                </p>

            </div>
        `;

    return;
  }

  // CREATE CARDS

  employeeList.forEach((employee) => {
    const card = document.createElement("div");

    card.classList.add("employee-card");

    card.innerHTML = `

            <div class="employee-header">

                <h2>
                    ${employee.name}
                </h2>

                <span class="employee-id">
                    ID: ${employee.id}
                </span>

            </div>


            <p>
                <strong>Role:</strong>
                ${employee.role}
            </p>


            <p>
                <strong>Department:</strong>
                ${employee.department}
            </p>


            <p>
                <strong>Salary:</strong>
                ₹${employee.salary.toLocaleString("en-IN")}
            </p>


            <div class="employee-actions">

                <button
                    class="edit-btn"
                    data-id="${employee.id}"
                >
                    Edit
                </button>


                <button
                    class="delete-btn"
                    data-id="${employee.id}"
                >
                    Delete
                </button>

            </div>
        `;

    employeeContainer.appendChild(card);
  });
}

// ==========================================
// 14. UPDATE STATISTICS
// ==========================================

function updateStatistics() {
  const totalEmployees = employees.length;

  const totalSalary = calculateTotalSalary();

  const averageSalary = calculateAverageSalary();

  document.getElementById("totalEmployees").textContent = totalEmployees;

  document.getElementById("totalSalary").textContent =
    `₹${totalSalary.toLocaleString("en-IN")}`;

  document.getElementById("averageSalary").textContent =
    `₹${averageSalary.toFixed(2)}`;
}

// ==========================================
// 15. DYNAMIC ROLE FILTER
// ==========================================

function updateRoleFilter() {
  const roleFilter = document.getElementById("roleFilter");

  const currentRole = roleFilter.value;

  const roles = [...new Set(employees.map((employee) => employee.role))];

  roleFilter.innerHTML = `
        <option value="all">
            All Roles
        </option>
    `;

  roles.forEach((role) => {
    const option = document.createElement("option");

    option.value = role;

    option.textContent = role;

    roleFilter.appendChild(option);
  });

  if (roles.includes(currentRole)) {
    roleFilter.value = currentRole;
  }
}

// ==========================================
// 16. FORM ELEMENTS
// ==========================================

const employeeForm = document.getElementById("employeeForm");

const nameInput = document.getElementById("employeeName");

const roleInput = document.getElementById("employeeRole");

const departmentInput = document.getElementById("employeeDepartment");

const salaryInput = document.getElementById("employeeSalary");

// ==========================================
// 17. ADD EMPLOYEE FORM
// ==========================================

employeeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();

  const role = roleInput.value.trim();

  const department = departmentInput.value.trim();

  const salary = Number(salaryInput.value);

  // VALIDATION

  if (name === "" || role === "" || department === "") {
    alert("Please fill in all fields.");

    return;
  }

  if (salary <= 0) {
    alert("Salary must be greater than 0.");

    return;
  }

  // ADD EMPLOYEE

  addEmployee(name, role, department, salary);

  // CLEAR FORM

  employeeForm.reset();
});

// ==========================================
// 18. SEARCH
// ==========================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const results = searchEmployees(searchInput.value);

  renderEmployees(results);
});

// ==========================================
// 19. ROLE FILTER
// ==========================================

const roleFilter = document.getElementById("roleFilter");

roleFilter.addEventListener("change", function () {
  const results = filterByRole(roleFilter.value);

  renderEmployees(results);
});

// ==========================================
// 20. SALARY FILTER
// ==========================================

const salaryFilter = document.getElementById("salaryFilter");

salaryFilter.addEventListener("input", function () {
  const minimumSalary = salaryFilter.value;

  if (minimumSalary === "") {
    renderEmployees();

    return;
  }

  const results = filterBySalary(minimumSalary);

  renderEmployees(results);
});

// ==========================================
// 21. EDIT / DELETE
// ==========================================

const employeeList = document.getElementById("employeeList");

employeeList.addEventListener("click", function (event) {
  const target = event.target;

  // DELETE

  if (target.classList.contains("delete-btn")) {
    deleteEmployee(target.dataset.id);

    return;
  }

  // EDIT

  if (target.classList.contains("edit-btn")) {
    const id = target.dataset.id;

    const employee = findEmployeeById(id);

    if (!employee) {
      return;
    }

    const newName = prompt("Employee name:", employee.name);

    if (newName === null) {
      return;
    }

    const newRole = prompt("Employee role:", employee.role);

    if (newRole === null) {
      return;
    }

    const newDepartment = prompt("Department:", employee.department);

    if (newDepartment === null) {
      return;
    }

    const newSalary = prompt("Salary:", employee.salary);

    if (newSalary === null) {
      return;
    }

    updateEmployee(id, {
      name: newName.trim(),
      role: newRole.trim(),
      department: newDepartment.trim(),
      salary: Number(newSalary),
    });
  }
});

// ==========================================
// 22. INITIAL LOAD
// ==========================================

renderEmployees();

updateStatistics();

updateRoleFilter();
