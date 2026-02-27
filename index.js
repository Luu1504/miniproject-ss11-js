let students = [
    { id: 1, name: "Nguyen Van A", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi B", age: 17, gpa: 7.2, status: "active" }
];

let isRunning = true;

while (isRunning) {
    let menu = "--- STUDENT MANAGEMENT SYSTEM ---\n";
    menu += "1. Create Student\n";
    menu += "2. Read All Students\n";
    menu += "3. Filter Scholarship (GPA > 8.0)\n";
    menu += "4. Update Student Profile\n";
    menu += "5. Delete Record\n";
    menu += "6. Compliance Verification\n";
    menu += "7. Academic Statistics (Average GPA)\n";
    menu += "8. Data Normalization (UPPERCASE)\n";
    menu += "0. Exit\n";
    menu += "Your choice:";

    let choice = prompt(menu);

    switch (choice) {
        case "1":
            let name = prompt("Enter Name:");
            let age = Number(prompt("Enter Age:"));
            let gpa = Number(prompt("Enter GPA:"));
            let status = prompt("Enter Status (active/inactive):");

            let newId = 1;
            if (students.length > 0) {
                newId = students[students.length - 1].id + 1;
            }

            let newStudent = {
                id: newId,
                name: name,
                age: age,
                gpa: gpa,
                status: status
            };
            students.push(newStudent);
            alert("Success!");
            break;

        case "2":
            let list = "--- ALL STUDENTS ---\n";
            for (let i = 0; i < students.length; i++) {
                let s = students[i];
                list += `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}\n`;
            }
            alert(list);
            break;

        case "3":
            let scholarshipInfo = "--- SCHOLARSHIP CANDIDATES ---\n";
            for (let i = 0; i < students.length; i++) {
                if (students[i].gpa > 8.0) {
                    scholarshipInfo += `- ${students[i].name} (${students[i].gpa})\n`;
                }
            }
            alert(scholarshipInfo);
            break;

        case "4":
            let updateId = Number(prompt("Enter ID to update:"));
            let foundUpdate = false;
            for (let i = 0; i < students.length; i++) {
                if (students[i].id === updateId) {
                    students[i].name = prompt("New Name:", students[i].name);
                    students[i].gpa = Number(prompt("New GPA:", students[i].gpa));
                    foundUpdate = true;
                    alert("Updated!");
                    break;
                }
            }
            if (!foundUpdate) alert("Not found!");
            break;

        case "5":
            let deleteId = Number(prompt("Enter ID to delete:"));
            let deleteIndex = -1;
            for (let i = 0; i < students.length; i++) {
                if (students[i].id === deleteId) {
                    deleteIndex = i;
                    break;
                }
            }
            if (deleteIndex !== -1) {
                students.splice(deleteIndex, 1);
                alert("Deleted!");
            } else {
                alert("Not found!");
            }
            break;

        case "6":
            let hasUnder18 = false;
            for (let i = 0; i < students.length; i++) {
                if (students[i].age < 18) {
                    hasUnder18 = true;
                    break;
                }
            }

            let isAllActive = true;
            for (let i = 0; i < students.length; i++) {
                if (students[i].status !== "active") {
                    isAllActive = false;
                    break;
                }
            }
            alert(`Has Student < 18: ${hasUnder18}\nAll Active: ${isAllActive}`);
            break;

        case "7":
            let sumGpa = 0;
            for (let i = 0; i < students.length; i++) {
                sumGpa = sumGpa + students[i].gpa;
            }
            let average = 0;
            if (students.length > 0) {
                average = sumGpa / students.length;
            }
            alert(`Average GPA: ${average.toFixed(2)}`);
            break;

        case "8":
            let upperStudents = [];
            for (let i = 0; i < students.length; i++) {
                let s = students[i];
                let copyStudent = {
                    id: s.id,
                    name: s.name.toUpperCase(),
                    age: s.age,
                    gpa: s.gpa,
                    status: s.status
                };
                upperStudents.push(copyStudent);
            }
            console.log("Normalized List (UPPERCASE):", upperStudents);
            alert("Normalized data sent to Console!");
            break;

        case "0":
            isRunning = false;
            alert("Goodbye!");
            break;

        default:
            alert("Invalid choice!");
            break;
    }
}