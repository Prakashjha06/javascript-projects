// ==========================================
// STUDENT MARKS CALCULATOR
// ==========================================


// ==========================================
// STUDENT DATA
// ==========================================

const students = [];


// ==========================================
// CALCULATE TOTAL
// ==========================================

function calculateTotal(marks) {

    return (
        marks.javascript +
        marks.html +
        marks.css
    );
}


// ==========================================
// CALCULATE PERCENTAGE
// ==========================================

function calculatePercentage(marks) {

    const total = calculateTotal(marks);

    return (total / 300) * 100;
}


// ==========================================
// CALCULATE GRADE
// ==========================================

function calculateGrade(percentage) {

    if (percentage >= 90) {
        return "A+";

    } else if (percentage >= 80) {
        return "A";

    } else if (percentage >= 70) {
        return "B";

    } else if (percentage >= 60) {
        return "C";

    } else if (percentage >= 50) {
        return "D";

    } else {
        return "F";
    }
}


// ==========================================
// GET STUDENT RESULT
// ==========================================

function getStudentResult(student) {

    const total = calculateTotal(student.marks);

    const percentage = calculatePercentage(student.marks);

    const grade = calculateGrade(percentage);

    const status = percentage >= 50
        ? "Pass"
        : "Fail";

    return {
        name: student.name,
        total: total,
        percentage: percentage,
        grade: grade,
        status: status
    };
}


// ==========================================
// DISPLAY STUDENT RESULT
// ==========================================

function displayStudentResult(result) {

    const resultsContainer =
        document.getElementById("results");


    const studentCard =
        document.createElement("div");


    studentCard.classList.add("student-card");


    studentCard.innerHTML = `

        <h2>${result.name}</h2>

        <p>
            <strong>Total Marks:</strong>
            ${result.total} / 300
        </p>

        <p>
            <strong>Percentage:</strong>
            ${result.percentage.toFixed(2)}%
        </p>

        <p>
            <strong>Grade:</strong>
            ${result.grade}
        </p>

        <p class="status">
            <strong>Status:</strong>
            ${result.status}
        </p>

    `;


    resultsContainer.appendChild(studentCard);
}


// ==========================================
// GET FORM ELEMENTS
// ==========================================

const nameInput =
    document.getElementById("studentName");

const javascriptInput =
    document.getElementById("javascriptMarks");

const htmlInput =
    document.getElementById("htmlMarks");

const cssInput =
    document.getElementById("cssMarks");

const calculateButton =
    document.getElementById("calculateBtn");


// ==========================================
// BUTTON CLICK
// ==========================================

calculateButton.addEventListener("click", function () {

    const name = nameInput.value.trim();

    const javascriptMarks =
        Number(javascriptInput.value);

    const htmlMarks =
        Number(htmlInput.value);

    const cssMarks =
        Number(cssInput.value);


    // VALIDATION

    if (name === "") {

        alert("Please enter student name.");

        return;
    }


    if (
        javascriptMarks < 0 ||
        javascriptMarks > 100 ||
        htmlMarks < 0 ||
        htmlMarks > 100 ||
        cssMarks < 0 ||
        cssMarks > 100
    ) {

        alert("Marks must be between 0 and 100.");

        return;
    }


    // CREATE STUDENT

    const student = {

        name: name,

        marks: {

            javascript: javascriptMarks,

            html: htmlMarks,

            css: cssMarks
        }
    };


    // SAVE STUDENT

    students.push(student);


    // CALCULATE RESULT

    const result =
        getStudentResult(student);


    // DISPLAY RESULT

    displayStudentResult(result);


    // CLEAR FORM

    nameInput.value = "";

    javascriptInput.value = "";

    htmlInput.value = "";

    cssInput.value = "";

});