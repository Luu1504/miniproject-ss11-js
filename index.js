let students = [
    { id: 1, name: "Nguyen Van A", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi B", age: 17, gpa: 7.2, status: "active" }
];

let isRunning = true;

while (isRunning) {
    let menu = `--- STUDENT MANAGEMENT SYSTEM ---
1. Create Student
2. Read All Students
3. Filter Scholarship (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics (Average GPA)
8. Data Normalization (UPPERCASE)
0. Exit
Your choice:`;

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

            let newStudent = { id: newId, name: name, age: age, gpa: gpa, status: status };
            students.push(newStudent);
            alert(`Đã thêm thành công sinh viên: ${name} (ID: ${newId})`);
            break;

        case "2":
            let list = "--- ALL STUDENTS ---\n";
            for (let i = 0; i < students.length; i++) {
                let s = students[i];
                list += `Mã ${s.id} - ${s.name} | Tuổi: ${s.age} | GPA: ${s.gpa} | Trạng thái: ${s.status}\n`;
            }
            alert(list);
            break;

        case "3":
            let scholarshipInfo = "--- DANH SÁCH HỌC BỔNG ---\n";
            for (let i = 0; i < students.length; i++) {
                if (students[i].gpa > 8.0) {
                    scholarshipInfo += `+ ${students[i].name} (Điểm: ${students[i].gpa})\n`;
                }
            }
            alert(scholarshipInfo);
            break;

        case "4":
            let updateId = Number(prompt("Nhập ID cần cập nhật:"));
            let foundUpdate = false;
            for (let i = 0; i < students.length; i++) {
                if (students[i].id === updateId) {
                    students[i].name = prompt(`Tên hiện tại (${students[i].name}), nhập tên mới:`, students[i].name);
                    students[i].gpa = Number(prompt(`GPA hiện tại (${students[i].gpa}), nhập GPA mới:`, students[i].gpa));
                    foundUpdate = true;
                    alert(`Đã cập nhật thông tin cho sinh viên ID ${updateId}`);
                    break;
                }
            }
            if (!foundUpdate) alert("Không tìm thấy ID!");
            break;

        case "5":
            let deleteId = Number(prompt("Nhập ID cần xóa:"));
            let deleteIndex = -1;
            for (let i = 0; i < students.length; i++) {
                if (students[i].id === deleteId) {
                    deleteIndex = i;
                    break;
                }
            }
            if (deleteIndex !== -1) {
                let removedName = students[deleteIndex].name;
                students.splice(deleteIndex, 1);
                alert(`Đã xóa sinh viên: ${removedName}`);
            } else {
                alert("Không tìm thấy ID!");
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
            alert(`Có sinh viên dưới 18: ${hasUnder18 ? "Có" : "Không"}\nTất cả đang hoạt động: ${isAllActive ? "Đúng" : "Sai"}`);
            break;

        case "7":
            let sumGpa = 0;
            for (let i = 0; i < students.length; i++) {
                sumGpa = sumGpa + students[i].gpa;
            }
            let avg = students.length > 0 ? (sumGpa / students.length).toFixed(2) : 0;
            alert(`Điểm GPA trung bình của ${students.length} sinh viên là: ${avg}`);
            break;

        case "8":
            let upperList = [];
            for (let i = 0; i < students.length; i++) {
                let s = students[i];
                let newObj = {
                    id: s.id,
                    name: s.name.toUpperCase(),
                    age: s.age,
                    gpa: s.gpa,
                    status: s.status
                };
                upperList.push(newObj);
            }
            console.log("Danh sách đã chuẩn hóa:", upperList);
            alert("Đã chuẩn hóa tên in hoa. Kiểm tra Console (F12) để xem kết quả.");
            break;

        case "0":
            isRunning = false;
            alert("Đã thoát chương trình!");
            break;

        default:
            alert("Lựa chọn không hợp lệ!");
            break;
    }
}