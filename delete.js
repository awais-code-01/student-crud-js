
import { prompt } from "../classes/student.js";
////////////////DELETE FUNCTION//////////
export function deleteStudent(studentDB) {
    let exit = false;

    while (!exit) {
        const choice = prompt(
            `
Delete Menu:

1. Delete student by ID
2. Show all students before delete
3. Exit

Enter your choice (1-3):
`
        );

        switch (choice) {

            case "1":
                const deleteId = parseInt(prompt("Enter student ID to delete:"));
                const success = studentDB.deleteStudentById(deleteId);

                if (success) {
                    console.log(`Student with ID ${deleteId} deleted successfully.`);
                } else {
                    console.log("Student not found. No deletion happened.");
                }
                break;

            case "2":
                console.log("Current Students:");
                studentDB.students.forEach(s => s.displayStudent());
                break;

            case "3":
                console.log("Exiting delete menu...");
                exit = true;
                break;

            default:
                console.log("Invalid choice! Please select 1–3.");
        }
    }
}


