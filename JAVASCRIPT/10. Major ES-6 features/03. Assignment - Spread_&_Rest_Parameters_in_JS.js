// ==========================================
// Spread with Arrays
// ==========================================

// Q1:
let originalArr = [10, 20, 30];
let newArr = [...originalArr, 40];
console.log("Original:", originalArr);
console.log("New:", newArr);

// Q2:
let frontend = ["HTML", "CSS"];
let backend = ["Node", "MongoDB"];
let fullStack = [...frontend, ...backend];
console.log(fullStack);

// Q3:
let scores = [45, 67, 89, 32, 90];
let updatedScores = [0, ...scores, 100];
console.log(updatedScores);

let word = "JavaScript";
let chars = [...word];
console.log(chars);


// ==========================================
// Spread with Objects
// ==========================================

// Q1:
let student = { name: "Arjun", age: 19 };
let studentCopy = { ...student };
console.log(studentCopy);

// Q2:
let personal = { name: "Krishna", city: "Ahmedabad" };
let academic = { branch: "CSE", year: 2 };
let combined = { ...personal, ...academic };
console.log(combined);

// Q3:
let user = { name: "Jenil", age: 20, city: "Surat" };
let updatedUser = { ...user, age: 21, college: "CodingGita" };
console.log("Original:", user);
console.log("Updated:", updatedUser);


// ==========================================
// Spread in Function Calls
// ==========================================

// Q1:
function multiply(a, b, c) {
  return a * b * c;
}
let nums = [2, 4, 5];
console.log(multiply(...nums));

// Q2:
let numbers = [78, 92, 65, 88, 95];
console.log(Math.max(...numbers));

// Q3:
function introduce(name, age, city) {
  console.log(`Hi, I am ${name}, ${age} years old, from ${city}.`);
}
let personData = ["Arjun", 19, "Ahmedabad"];
introduce(...personData);

// More than 3 elements (extra elements are ignored)
let extraData = ["Arjun", 19, "Ahmedabad", "CSE", "Extra"];
introduce(...extraData);

// Fewer than 3 elements (missing parameters become undefined)
let lessData = ["Arjun", 19];
introduce(...lessData);


// ==========================================
// Rest in Function Parameters
// ==========================================

// Q1:
function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll(10, 20, 30, 40));

// Q2:
function showDetails(firstName, ...otherInfo) {
  console.log("First Name:", firstName);
  console.log("Other Info:", otherInfo);
}
showDetails("Krishna", 20, "Ahmedabad", "CSE");

// Q3:
function calculateAverage(...marks) {
  if (marks.length === 0) return 0;
  let sum = marks.reduce((acc, m) => acc + m, 0);
  return sum / marks.length;
}
console.log(calculateAverage());          // 0
console.log(calculateAverage(85));        // 85
console.log(calculateAverage(80, 90, 70)); // 80


// ==========================================
// Rest in Array Destructuring
// ==========================================

// Q1:
let techStack = ["HTML", "CSS", "JavaScript", "React"];
let [first, ...rest] = techStack;
console.log("First:", first);
console.log("Rest:", rest);

// Q2:
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
let [color1, color2, ...remainingColors] = colors;
console.log("First two:", color1, color2);
console.log("Remaining:", remainingColors);

// Q3:
let allStudents = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];
let [monitor, viceMonitor, ...students] = allStudents;
console.log("Monitor:", monitor);
console.log("Vice Monitor:", viceMonitor);
console.log("Students:", students);

function addMoreStudents(...extraNames) {
  students.push(...extraNames);
}
addMoreStudents("Rohan", "Meet");
console.log("Updated Students:", students);


// ==========================================
// Rest in Object Destructuring
// ==========================================

// Q1:
let studentObj = { name: "Arjun", age: 19, branch: "CSE" };
let { name: studentName, ...details } = studentObj;
console.log("Name:", studentName);
console.log("Details:", details);

// Q2:
let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 };
let { title, price, ...info } = product;
console.log("Title:", title);
console.log("Price:", price);
console.log("Info:", info);

// Q3:
let userObj = {
  name: "Krishna",
  age: 20,
  city: "Ahmedabad",
  skills: ["HTML", "CSS", "JS"],
  college: "CodingGita"
};
let { name: userName, skills, ...profile } = userObj;
console.log("Name:", userName);
console.log("Skills:", skills);
console.log("Profile:", profile);

function addSkills(...newSkills) {
  return [...skills, ...newSkills];
}
console.log("Combined Skills:", addSkills("React", "Node.js"));