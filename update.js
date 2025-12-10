import { prompt } from "../classes/student.js";
////////////////////////FOR UPDATION/////////////////
export function updateStudent(studentDB) {
    const studentId = parseInt(prompt("Enter student ID to update:"));
    const student = studentDB.findStudentById(studentId);

    if (!student) {
        console.log("Student not found!");
        return;
    }

    let exit = false;

    while (!exit) {
        console.log("\nCurrent Student:");
        student.displayStudent();

        let choice = prompt(
            `What do you want to update?

1. Update Name
2. Update City
3. Update Age
4. Update Roll No
5. Exit

Enter your choice (1-5): `
        );

        switch (choice) {

            case "1":
                const newName = prompt("Enter new name:");
                if (studentDB.updateStudentName(studentId, newName)) {
                    console.log("Name updated successfully!");
                    console.log(newName);


                }
                break;

            case "2":
                const newCity = prompt("Enter new city:");
                if (studentDB.updateStudentCity(studentId, newCity)) {
                    console.log("City updated successfully!");
                }
                break;

            case "3":
                const newAge = parseInt(prompt("Enter new age:"));
                if (studentDB.updateStudentAge(studentId, newAge)) {
                    console.log("Age updated successfully!");
                }
                break;

            case "4":
                const newRoll = parseInt(prompt("Enter new roll number:"));
                if (studentDB.updateStudentRollNo(studentId, newRoll)) {
                    console.log("Roll No updated successfully!");
                }
                break;

            case "5":
                console.log("Exiting update menu...");
                exit = true;
                break;

            default:
                console.log("Invalid choice! Please select 1–5.");
        }
    }
}
