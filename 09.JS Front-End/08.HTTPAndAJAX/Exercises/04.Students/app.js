const url = "http://localhost:3030/jsonstore/collections/students";
const tableRef = document.getElementById("results");
const tbodyRef = tableRef.children[1];
const inputsRef = document.querySelectorAll("input");
const firstNameRef = inputsRef[0];
const lastNameRef = inputsRef[1];
const facultyNumberRef = inputsRef[2];
const gradeRef = inputsRef[3];
const buttonRef = document.getElementById("submit");

buttonRef.addEventListener('click', onSubmit);

async function onSubmit() {
    const firstName = firstNameRef.value;
    const lastName = lastNameRef.value;
    const facultyNumber = facultyNumberRef.value;
    const grade = Number(gradeRef.value);

    if (!firstName || !lastName || !facultyNumber || !grade) {
        return;
    }

    const student = {
        firstName,
        lastName,
        facultyNumber,
        grade
    }

    const options = {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(student)
    }

    const response = await fetch(url, options);

    if (!response.ok) {
        return;
    }

    loadRecords();
}

async function loadRecords() {
    const response = await fetch(url);

    if (response.status !== 200) {
        return
    }
    const data = await response.json();
    const students = Object.values(data);

    tbodyRef.innerHTML = "";

    students.forEach(student => {
        createRecord(student);
    });
}

function createRecord(record) {
    const tr = document.createElement("tr");
    const tdFirstName = document.createElement("td");
    tdFirstName.textContent = record.firstName;
    const tdLastName = document.createElement("td");
    tdLastName.textContent = record.lastName;
    const tdFacultyNumber = document.createElement("td");
    tdFacultyNumber.textContent = record.facultyNumber;
    const tdGrade = document.createElement("td");
    tdGrade.textContent = Number(record.grade);
    tr.appendChild(tdFirstName);
    tr.appendChild(tdLastName);
    tr.appendChild(tdFacultyNumber);
    tr.appendChild(tdGrade);
    tbodyRef.appendChild(tr);
}

loadRecords();