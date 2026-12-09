// Array of Student Objects
let students = [
    { id: 1, name: "Ana Reyes", course: "BSIT", grade: 92 },
    { id: 2, name: "Ben Cruz", course: "BSIT", grade: 74 },
    { id: 3, name: "Carla Lim", course: "BSED", grade: 88 },
    { id: 4, name: "Dino Batucan", course: "BSIT", grade: 85 },
    { id: 5, name: "Ella Santos", course: "BSED", grade: 90 }
];

// Display Student Records
function renderTable(list) {
    let rows = document.getElementById("rows");

    if (list.length === 0) {
        rows.innerHTML = '<tr><td colspan="5">No records found.</td></tr>';
        return;
    }

    let html = "";

    for (let i = 0; i < list.length; i++) {
        let student = list[i];

        html += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="delete-btn" onclick="removeStudent(${student.id})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    }

    rows.innerHTML = html;
}

// Add Student using push()
document.getElementById("addForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let newStudent = {
        id: Number(document.getElementById("studentId").value),
        name: document.getElementById("studentName").value,
        course: document.getElementById("course").value,
        grade: Number(document.getElementById("grade").value)
    };

    students.push(newStudent);

    renderTable(students);
    this.reset();
});

// Search Student using filter()
document.getElementById("searchBtn").addEventListener("click", function() {
    let searchTerm = document.getElementById("searchInput").value.toLowerCase();

    let results = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm)
    );

    if (results.length === 0) {
        document.getElementById("searchMessage").textContent =
            "No matching records found.";
    } else {
        document.getElementById("searchMessage").textContent =
            results.length + " matching record(s) found.";
    }

    renderTable(results);
});

// Show All Students
document.getElementById("showAllBtn").addEventListener("click", function() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchMessage").textContent = "";
    renderTable(students);
});

// Remove Student using findIndex() and splice()
function removeStudent(id) {
    let index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        students.splice(index, 1);
        renderTable(students);
    }
}

// Sort Grade Ascending
document.getElementById("ascendingBtn").addEventListener("click", function() {
    let sorted = [...students].sort((a, b) => a.grade - b.grade);
    renderTable(sorted);
});

// Sort Grade Descending
document.getElementById("descendingBtn").addEventListener("click", function() {
    let sorted = [...students].sort((a, b) => b.grade - a.grade);
    renderTable(sorted);
});

// Sort Alphabetically
document.getElementById("alphabeticalBtn").addEventListener("click", function() {
    let sorted = [...students].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    renderTable(sorted);
});

// Initial Display
renderTable(students);