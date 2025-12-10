///////////----------------------OOOOOP-----------CODE FOR CRUD/////////////////


import { StudentDatabase } from "../classes/studentDb.js";
import { searchStudent } from "./search.js";
import { updateStudent } from "./update.js";
import { deleteStudent } from "./delete.js";

const studentDB = new StudentDatabase();

studentDB.generateRandomStudents(10);

console.log("Students Generated:");
studentDB.students.forEach(s => s.displayStudent());

searchStudent(studentDB);
updateStudent(studentDB);
deleteStudent(studentDB);

console.log("Final Students:");
studentDB.students.forEach(s => s.displayStudent());