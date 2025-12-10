  import { prompt } from "../classes/student.js";
  // Allow user to search for a student
export function searchStudent(studentDB) {
    let exit = false;
    while (!exit) {
        const searchType = prompt("Do you want to search by 'id' ,'age' ,'city' , 'name'? or type 'exit' for exist ").toLowerCase();

        if (searchType === 'id') {
            const studentId = parseInt(prompt("Enter student ID to search:"));
            const foundStudent = studentDB.findStudentById(studentId);
            if (foundStudent) {
                console.log("Student found:");
                foundStudent.displayStudent();
            } else {
                console.log("Student not found.");
            }
        }
        else if (searchType === 'age') {
            const studentAge = parseInt(prompt("Enter student age to search:"));
            const foundStudent = studentDB.findStudentByAge(studentAge);
            if (foundStudent) {
                console.log("Student found:");
                foundStudent.forEach(student => student.displayStudent());
            } else {
                console.log("Student not found.");
            }
        } else if (searchType === 'name') {
            const studentName = prompt("Enter student name (or part of it) to search:");
            const foundStudents = studentDB.findStudentByName(studentName);
            if (foundStudents.length > 0) {
                console.log("Students found:");
                foundStudents.forEach(student => student.displayStudent());
            } else {
                console.log("No students found with that name.");
            }
        } else if (searchType === 'city') {
            const studentCity = prompt("Enter student city (or part of it) to search:");
            const foundStudents = studentDB.findStudentByCity(studentCity);
            if (foundStudents.length > 0) {
                console.log("Students found:");
                foundStudents.forEach(student => student.displayStudent());
            } else {
                console.log("No students found with that city.");
            }
        } else if (searchType === 'exit') {
            console.log("Exiting...");
            exit = true;
        }

        else {
            console.log("Invalid search type. Please enter 'id' or 'name'.");
        }
    }
}

