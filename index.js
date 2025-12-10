/*import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });

import { generateRandomStudentData, getStudentDistributionByCity } from './function.js';


const studentData = generateRandomStudentData(20);
console.log(studentData);
//to read specific data........
let studentIdToFind = prompt("Enter student ID to find:");

let foundStudent = studentData.find(student => student.id === parseInt(studentIdToFind));

if (foundStudent) {
let exit=false;
while(!exit){

    const selectOption = prompt(
        "What do you want to see? (name, age, city, rollno) — or type 'exit' to quit: "
    ).toLowerCase();

    switch (selectOption) {
        case "name":
            console.log("Name:", foundStudent.name);
            break;

        case "age":
            console.log("Age:", foundStudent.age);
            break;

        case "city":
            console.log("City:", foundStudent.city);
            break;

        case "rollno":
            console.log("Roll No:", foundStudent.rollno);
            break;

        case "exit":
            console.log("Exiting...");
            exit=true;
            break;

        default:
            console.log("Invalid option. Please choose (name, age, city, rollno).");
    }
    
}

} else {
    console.log("Student not found.");
}


//.................//

/////FOR UPDATING......../////
let studentIdToUpdate = prompt("Enter student ID to update:");

let indexToUpdate = studentData.findIndex(
    student => student.id === parseInt(studentIdToUpdate)
);

if (indexToUpdate !== -1) {

    let exit = false;

    while (!exit) {
        let choice = prompt(
`What do you want to update?

1. Update Name
2. Update City
3. Update Age
4. Exit

Enter your choice (1-4):
`);

        switch (choice) {

            case "1":
                let newName = prompt("Enter new name:");
                studentData[indexToUpdate].name = newName;
                console.log("Name updated successfully.");
                break;

            case "2":
                let newCity = prompt("Enter new city:");
                studentData[indexToUpdate].city = newCity;
                console.log("City updated successfully.");
                break;

            case "3":
                let newAge = prompt("Enter new age:");
                studentData[indexToUpdate].age = parseInt(newAge);
                console.log("Age updated successfully.");
                break;

            case "4":
                console.log("Exiting update menu...");
                exit = true;
                break;

            default:
                console.log("Invalid choice! Please select 1–4.");
        }
    }

} else {
    console.log("Student not found for update.");
}

console.log(studentData);


//////////---------------DELETE--------//////
let studentIdToDelete = prompt("Enter student ID to delete:");

let indexToDelete = studentData.findIndex(
    student => student.id === parseInt(studentIdToDelete)
);
console.log(indexToDelete);
if (indexToDelete !== -1) {

    let exit = false;

    while (!exit) {
        let choice = prompt(
`What do you want to delete?

1. Delete Name
2. Delete City
3. Delete Age
4. Delete Roll No
5. Delete Entire Student
6. Exit

Enter your choice (1-6):
`);

        switch (choice) {

            case "1":
                studentData[indexToDelete].name = "";
                console.log("Name deleted successfully.");
                break;

            case "2":
                studentData[indexToDelete].city = "";
                console.log("City deleted successfully.");
                break;

            case "3":
                studentData[indexToDelete].age = "";
                console.log("Age deleted successfully.");
                break;

            case "4":
                studentData[indexToDelete].rollNo = "";
                console.log("Roll No deleted successfully.");
                break;

            case "5":
                studentData.splice(indexToDelete, 1);
                console.log("Entire student deleted successfully.");
                exit = true;  // exit because student no longer exists
                break;

            case "6":
                console.log("Exiting delete menu...");
                exit = true;
                break;

            default:
                console.log("Invalid choice! Please select 1–6.");
        }
    }

} else {
    console.log("Student not found for deletion.");
}

console.log(studentData);




////////////-----------------//////////
//////STATISTICS *******
////****YOUNGEST */
/*let findYoungest = prompt("if want to find youngest,then type any word or alphabet and press enter:");
findYoungest = true;

if (findYoungest) {
    const minAge = Math.min(...studentData.map(person => person.age));
    console.log(minAge);
    const youngestPeople = studentData.filter(person => person.age === minAge);
    console.log(youngestPeople);
};

///////OLDEST////////
let findOldest = prompt("if want to find oldest,then type any word or alphabet and press enter:");
findOldest = true;
if (findOldest) {
    const maxAge = Math.max(...studentData.map(person => person.age));
    console.log(maxAge);
    const oldestPeople = studentData.filter(person => person.age === maxAge);
    console.log(oldestPeople);
} else {
    console.log("went something wrong")
};

/////distribution of students on basis of cities


// How to use the function
const distribution = getStudentDistributionByCity(studentData);
console.log(distribution);

*/



