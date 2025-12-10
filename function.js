/*import promptSync from 'prompt-sync';
const prompt = promptSync({ sigint: true });



 export function generateRandomStudentData(count) {
  const students = [];
  const names = ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank", "Grace", "Heidi", "Ivan", "Judy", "Kevin", "Liam", "Mia", "Noah", "Olivia", "Peter", "Quinn", "Rachel", "Sam", "Tina"];
  const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose"];
  

  for (let i = 0; i < count; i++) {
    const randomNameIndex = Math.floor(Math.random() * names.length);
    const randomCityIndex = Math.floor(Math.random() * cities.length);

    const student = {
      id: i + 1, // Unique ID for each student
      name: names[randomNameIndex],
      age: Math.floor(Math.random() * (25 - 18 + 1)) + 18, // Random age between 18 and 25
      rollNo:Math.floor(Math.random() * (100 - 1 + 1)) + 18,
      city: cities[randomCityIndex]
    };
    students.push(student);
  }
  return students;
}

/*const studentData = generateRandomStudentData(20);
console.log(studentData);*/

///function 2 for students count on basis of cities///////

/*let findCities=prompt("enter city name:");
    
         const studentsCity = studentData.filter(student=> student.city == findCities);
         console.log(studentsCity);*/


        /*export function getStudentDistributionByCity(studentList) {
    // Use an object to store the counts for each city
    const cityCounts =[] ;

    // Iterate over each student in the list
    for (const student of studentList) {
        const city = student.city;

        // Check if the city is already a key in the cityCounts object
        if (cityCounts[city]) {
            // If it exists, increment the count
            cityCounts[city]++;
        } else {
            // If it doesn't exist, initialize the count to 1
            cityCounts[city] = 1;
        }
    }

    return cityCounts;
}
/*const distribution = getStudentDistributionByCity(studentData);
console.log(distribution);*/
