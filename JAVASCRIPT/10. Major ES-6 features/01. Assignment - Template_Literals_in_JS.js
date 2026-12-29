// ==========================================
// 1. Insert Variables (Interpolation)
// ==========================================

// Q1.1: `${}` is used for interpolation to insert variables or expressions inside backticks.
let exName = "Rahul";
console.log(`Hello ${exName}`);

// Q1.2 Output:
// My name is Rahul and I live in Ahmedabad.

// Q1.3: Error - used double quotes instead of backticks.
let product = "Laptop";
let price = 45000;
let message = `The ${product} costs Rs. ${price}`;
console.log(message);

// Q1.4:
let studentName = "Priya";
let collegeName = "ABC College";
let semester = 2;
console.log(`My name is ${studentName}. I study at ${collegeName} in semester ${semester}.`);

// Q1.5:
let movieName = "Inception";
let actor = "Leonardo DiCaprio";
let releaseYear = 2010;
console.log(`${movieName} stars ${actor} and was released in ${releaseYear}.`);

// Q1.6:
// `Hello ${name}` prints: Hello Amit (evaluates variable `name`).
// `Hello name` prints: Hello name (treats `name` as plain text because `${}` is missing).

// Q1.7:
let itemName = "notebooks";
let quantity = 3;
let itemPrice = 50;
console.log(`You purchased ${quantity} ${itemName} at Rs. ${itemPrice} each. Total amount: Rs. ${quantity * itemPrice}.`);


// ==========================================
// 2. Insert Expressions
// ==========================================

// Q2.1: An expression is any code that produces a value (e.g., 2 + 3). Place it inside `${expression}`.

// Q2.2 Output:
// Addition: 20
// Division: 3
// Remainder: 0

// Q2.3 Output:
// Result: 28
// Result: 40

// Q2.4:
let length = 10;
let width = 5;
console.log(`Area: ${length * width}, Perimeter: ${2 * (length + width)}`);

// Q2.5:
let principal = 1000;
let rate = 5;
let time = 2;
console.log(`Simple Interest: ${(principal * rate * time) / 100}`);

// Q2.6: Error - division runs before addition without parentheses.
let num1 = 20;
let num2 = 10;
console.log(`Average: ${(num1 + num2) / 2}`);

// Q2.7:
let totalMarks = 425;
let totalSubjects = 5;
console.log(`You scored an average of ${totalMarks / totalSubjects} marks.`);


// ==========================================
// 3. Multiline Strings
// ==========================================

// Q3.1: A string that spans multiple lines. Template literals preserve line breaks without needing `\n`.

// Q3.2 Output:
//
// JavaScript
// Python
// Java
//

// Q3.3: Error - double quotes cannot span multiple lines.
let details = `Name: Riya
Age: 20
Course: B.Tech`;
console.log(details);

// Q3.4:
let empDetails = `Employee Details
Name: Karan
Department: Development
Salary: 30000`;
console.log(empDetails);

// Q3.5:
let menu = `Restaurant Menu
1. Pizza - Rs. 250
2. Burger - Rs. 120
3. Pasta - Rs. 180
4. Cold Coffee - Rs. 90`;
console.log(menu);

// Q3.6:
let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;
console.log(notice);

// Q3.7:
let customer = "Rohan";
let invProduct = "Keyboard";
let invQty = 2;
let invPrice = 1200;
let invoice = `Invoice
Customer: ${customer}
Product: ${invProduct}
Quantity: ${invQty}
Price: Rs. ${invPrice}
Total: Rs. ${invQty * invPrice}`;
console.log(invoice);


// ==========================================
// 4. HTML Templates
// ==========================================

// Q4.1: Strings containing HTML markup with dynamic JS values inserted using `${}` inside backticks.

// Q4.2 Output:
//
// <div>
//     <h2>Smartphone</h2>
//     <p>Price: Rs. 25000</p>
// </div>
//

// Q4.3: Error - double quotes used instead of backticks for multiline & interpolation.
let course = "Full Stack Development";
let duration = "6 Months";
let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;
console.log(card);

// Q4.4:
let bookName = "Clean Code";
let author = "Robert C. Martin";
let bookPrice = 600;
let bookCard = `
<div class="book-card">
    <h2>${bookName}</h2>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${bookPrice}</p>
</div>
`;
console.log(bookCard);

// Q4.5:
let dishName = "Paneer Tikka";
let category = "Starter";
let dishPrice = 280;
let menuCard = `
<div>
    <h3>${dishName}</h3>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`;
console.log(menuCard);

// Q4.6:
let employeeName = "Neha";
let designation = "Developer";
let department = "Engineering";
let experience = "3 years";
let profileCard = `
<div>
    <h2>${employeeName}</h2>
    <p>Designation: <span>${designation}</span></p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience}</span></p>
</div>
`;
console.log(profileCard);

// Q4.7:
let shopProduct = "Shoes";
let shopPrice = 2000;
let discount = 10; // percentage
let stockStatus = "In Stock";
let productCard = `
<div>
    <h2>${shopProduct}</h2>
    <p>Original Price: Rs. ${shopPrice}</p>
    <p>Discount: ${discount}%</p>
    <p>Final Price: Rs. ${shopPrice - (shopPrice * discount) / 100}</p>
    <span>Status: ${stockStatus}</span>
</div>
`;
console.log(productCard);


// ==========================================
// 5. Ternary Operator Inside Template Literals
// ==========================================

// Q5.1: Allows conditional output directly inside `${}`.
let isPass = true;
console.log(`Status: ${isPass ? "Passed" : "Failed"}`);

// Q5.2 Output:
// Entry: Not Allowed

// Q5.3 Output:
// Weather: Hot

// Q5.4:
let balance = 400;
console.log(`Account: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);

// Q5.5:
let attendance = 80;
console.log(`Exam Status: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);

// Q5.6:
let number = -5;
console.log(`Number is ${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}`);

// Q5.7:
let marks = 82;
let stuName = "Riya";
console.log(`${stuName}: ${
  marks >= 90 ? "Excellent" :
  marks >= 75 ? "Very Good" :
  marks >= 50 ? "Pass" : "Fail"
}`);


// ==========================================
// 6. Objects & Arrays Inside Template Literals
// ==========================================

// Q6.1: Use dot notation for objects (`${obj.key}`) and index notation for arrays (`${arr[0]}`).

// Q6.2 Output:
// Employee: Meera
// Department: HR

// Q6.3 Output:
// First Color: Red
// Last Color: Green

// Q6.4:
let car = { brand: "Toyota", model: "Fortuner", year: 2024 };
console.log(`Car details: ${car.brand} ${car.model} (${car.year}).`);

// Q6.5:
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];
console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);

// Q6.6:
let order = { customerName: "Amit", product: "Mouse", quantity: 2, price: 800 };
console.log(`Order Summary: ${order.customerName} ordered ${order.quantity} ${order.product}(s). Total: Rs. ${order.quantity * order.price}.`);

// Q6.7:
let students = [
  { name: "Karan", branch: "CE", marks: 80 },
  { name: "Ananya", branch: "IT", marks: 88 },
  { name: "Rohan", branch: "EC", marks: 75 }
];
console.log(`Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}`);


// ==========================================
// 7. Common Mistakes in Template Literals
// ==========================================

// Q7.1: Backticks (`` ` ``). Single and double quotes treat `${}` as literal text.

// Q7.2 Output:
// Hello name
// Hello Rohit

// Q7.3: Error - double quotes used instead of backticks.
let itemCost = 500;
console.log(`The price is ${itemCost}`);

// Q7.4:
let courseName = "JavaScript";
console.log(`${courseName}`);

// Q7.5: Error - double quotes cannot be used for interpolation or multiline strings.
let pName = "Sneha";
let pAge = 21;
let pMessage = `My name is ${pName}
I am ${pAge} years old.`;
console.log(pMessage);

// Q7.6: Mistake - missing `${}` around `a + b`.
let a = 40;
let b = 60;
console.log(`Total: ${a + b}`);

// Q7.7:
let prodName = "Headphones";
let prodQty = 2;
let unitPrice = 1500;
console.log(`Product: ${prodName}
Quantity: ${prodQty}
Price per item: Rs. ${unitPrice}
Total Amount: Rs. ${prodQty * unitPrice}`);