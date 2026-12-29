// ==========================================
// 1. Array Destructuring
// ==========================================

// Q1.1: Unpacks values from an array into separate variables in one statement for cleaner, shorter code.

// Q1.2 Output:
// Riya
// 25
// Developer

// Q1.3: Error - used object destructuring `{}` instead of array destructuring `[]`.
let colors1 = ["Red", "Green", "Blue"];
let [first1, second1, third1] = colors1;
console.log(first1, second1, third1);

// Q1.4:
let itemTuple = ["Keyboard", 1500, 2];
let [prodName1, prodPrice1, prodQty1] = itemTuple;
console.log(prodName1, prodPrice1, prodQty1);

// Q1.5:
let langs = ["JavaScript", "Python", "Java", "C++", "Go"];
let [lang1, lang2, lang3] = langs;
console.log(lang1, lang2, lang3);

// Q1.6:
let employee1 = ["Karan", "IT", 25000, "Ahmedabad"];
let [empName1, , empSalary1, empCity1] = employee1;
console.log(empName1, empSalary1, empCity1);

// Q1.7:
let bookTuple = ["Clean Code", "Robert C. Martin", 600, 2008];
let [bookTitle, bookAuthor, bookPrice, bookYear] = bookTuple;
console.log(`${bookTitle} by ${bookAuthor} (${bookYear}) costs Rs. ${bookPrice}.`);


// ==========================================
// 2. Skip Values in Array Destructuring
// ==========================================

// Q2.1: Leave empty slots separated by commas inside `[]`. Example: let [a, , c] = [1, 2, 3];

// Q2.2 Output:
// 10
// 30
// 50

// Q2.3: Error - missing comma to skip `"Mango"`.
let fruits2 = ["Apple", "Mango", "Orange"];
let [firstFruit, , thirdFruit] = fruits2;
console.log(firstFruit);
console.log(thirdFruit);

// Q2.4:
let subjects2 = ["Maths", "Science", "English", "Computer", "Physics"];
let [sub1, , , sub4] = subjects2;
console.log(sub1, sub4);

// Q2.5:
let person2 = ["Aarav", 24, "Male", "Surat", "Engineer"];
let [personName2, , , personCity2, personJob2] = person2;
console.log(personName2, personCity2, personJob2);

// Q2.6:
let details2 = ["Laptop", 45000, "Dell", 2, "Electronics"];
let [devName2, , devBrand2, , devCategory2] = details2;
console.log(devName2, devBrand2, devCategory2);

// Q2.7:
let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
let [d1, , d3, , d5, , d7] = days;
console.log(d1, d3, d5, d7);


// ==========================================
// 3. Default Values in Array Destructuring
// ==========================================

// Q3.1: Fallback values assigned when a destructured element is `undefined` or out of bounds.

// Q3.2 Output:
// Amit
// IT

// Q3.3: Code already matches expected output (`Mobile`, `15000`), ensure array only has 1 element.
let product3 = ["Mobile"];
let [prodName3, prodPrice3 = 15000] = product3;
console.log(prodName3);
console.log(prodPrice3);

// Q3.4:
let person3 = ["Neha"];
let [pName3, pAge3 = 20, pCity3 = "Surat"] = person3;
console.log(pName3, pAge3, pCity3);

// Q3.5:
let laptop3 = ["HP", 55000];
let [lapBrand3, lapPrice3, lapRam3 = "8GB", lapStorage3 = "512GB"] = laptop3;
console.log(lapBrand3, lapPrice3, lapRam3, lapStorage3);

// Q3.6 Output & Note:
// JavaScript
// ES6
// null
// Defaults trigger only on `undefined`, not `null`.

// Q3.7:
let student3 = ["Rohan", 88];
let [stuName3, stuMarks3, stuGrade3 = "Not Assigned"] = student3;
console.log(stuName3, stuMarks3, stuGrade3);


// ==========================================
// 4. Swap Variables Using Destructuring
// ==========================================

// Q4.1: Exchanging values between variables; `[a, b] = [b, a]` uses a temporary array behind the scenes.

// Q4.2 Output:
// 100
// 50

// Q4.3: Error - `[a, b] = [a, b]` does not swap; reverse the right side.
let a4 = 15;
let b4 = 25;
[a4, b4] = [b4, a4];
console.log(a4, b4);

// Q4.4:
let firstName4 = "Kashyap";
let lastName4 = "Katariya";
[firstName4, lastName4] = [lastName4, firstName4];
console.log(firstName4, lastName4);

// Q4.5:
let a5 = 10;
let b5 = 20;
let c5 = 30;
[a5, b5, c5] = [c5, a5, b5];
console.log(a5, b5, c5);

// Q4.6:
let x6 = 5;
let y6 = 10;
let z6 = 15;
[x6, z6] = [z6, x6];
console.log(x6, y6, z6);

// Q4.7:
let p1Score = 100;
let p2Score = 200;
let p3Score = 300;
[p1Score, p2Score, p3Score] = [p3Score, p1Score, p2Score];
console.log(p1Score, p2Score, p3Score);


// ==========================================
// 5. Rest Operator (`...`) in Array Destructuring
// ==========================================

// Q5.1: Collects all remaining array elements into a new array.

// Q5.2 Output:
// 5
// 10
// [15, 20, 25]

// Q5.3: Error - rest element must be last in the destructuring pattern.
let subjects5 = ["Maths", "English", "Science", "Computer"];
let [firstSub5, ...remainingSubs5] = subjects5;
console.log(firstSub5);
console.log(remainingSubs5);

// Q5.4:
let cities5 = ["Ahmedabad", "Mumbai", "Delhi", "Pune", "Jaipur", "Bengaluru"];
let [city1, city2, ...otherCities5] = cities5;
console.log(city1, city2, otherCities5);

// Q5.5:
let marks5 = [85, 90, 78, 92, 88, 95];
let [firstMark5, ...restMarks5] = marks5;
console.log(firstMark5, restMarks5);

// Q5.6:
let students5 = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"];
let [st1, st2, st3, ...restStudents5] = students5;
console.log(st1, st2, st3, restStudents5);

// Q5.7:
let products5 = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
let [mainProduct, secondaryProduct, ...otherProducts] = products5;
console.log(mainProduct, secondaryProduct, otherProducts);


// ==========================================
// 6. Object Destructuring
// ==========================================

// Q6.1: Extracts object properties by key name rather than positional index.

// Q6.2 Output:
// Toyota
// Fortuner
// 2024

// Q6.3: Error - `employeeName` does not exist on `employee`; key must be `name`.
let employee6 = { name: "Rohan", salary: 35000, department: "Sales" };
let { name: empName6, salary: empSalary6, department: empDept6 } = employee6;
console.log(empName6, empSalary6, empDept6);

// Q6.4:
let mobile6 = { brand: "Samsung", model: "S23 FE", price: 54999, color: "Graphite" };
let { brand: mobBrand6, model: mobModel6, price: mobPrice6, color: mobColor6 } = mobile6;
console.log(mobBrand6, mobModel6, mobPrice6, mobColor6);

// Q6.5:
let person6 = { name: "Neha", age: 22, city: "Vadodara", profession: "Designer", country: "India" };
let { name: personName6, city: personCity6 } = person6;
console.log(personName6, personCity6);

// Q6.6:
let course6 = { courseName: "Full Stack Development", duration: "6 Months", fees: 30000, mode: "Online" };
let { mode: courseMode6, fees: courseFees6, courseName: courseTitle6 } = course6;
console.log(courseTitle6, courseFees6, courseMode6);

// Q6.7:
let movie6 = { name: "Interstellar", director: "Christopher Nolan", rating: 8.7, releaseYear: 2014 };
let { name: movName6, director: movDir6, rating: movRating6, releaseYear: movYear6 } = movie6;
console.log(`${movName6} (${movYear6}), directed by ${movDir6}, has a rating of ${movRating6}.`);


// ==========================================
// 7. Rename Variables in Object Destructuring
// ==========================================

// Q7.1: Maps a property key to a different variable name (`key: newName`) to avoid collisions or clarify scope.

// Q7.2 Output:
// Dhruv
// 24

// Q7.3: Error - `name` was renamed to `productName`, so `name` is not defined.
let product7 = { name: "Keyboard", price: 1200 };
let { name: productName7, price: price7 } = product7;
console.log(productName7);
console.log(price7);

// Q7.4:
let customer7 = { name: "Priya", city: "Rajkot", age: 25 };
let { name: customerName, city: customerCity } = customer7;
console.log(customerName, customerCity);

// Q7.5:
let teacher7 = { name: "Dr. Mehta", subject: "DSA", experience: 8 };
let { name: teacherName, subject: subjectName, experience: yearsOfExperience } = teacher7;
console.log(teacherName, subjectName, yearsOfExperience);

// Q7.6:
let laptop7 = { brand: "Lenovo", price: 65000, processor: "Intel i7", ram: "16GB" };
let { brand: laptopBrand, price: laptopPrice, processor: cpu, ram: memory } = laptop7;
console.log(laptopBrand, laptopPrice, cpu, memory);

// Q7.7:
let student7 = { name: "Ananya" };
let teacher7b = { name: "Prof. Shah" };
let { name: studentName7 } = student7;
let { name: teacherName7 } = teacher7b;
console.log(studentName7, teacherName7);


// ==========================================
// 8. Default Values in Object Destructuring
// ==========================================

// Q8.1: Used when a property is missing or explicitly set to `undefined`.

// Q8.2 Output:
// Kunal
// 25000

// Q8.3: Error - default value was `"User"` instead of `"Admin"`.
let user8 = { username: "admin" };
let { username: userName8, role: role8 = "Admin" } = user8;
console.log(userName8);
console.log(role8);

// Q8.4:
let student8 = { name: "Dev", branch: "IT" };
let { name: stuName8, branch: stuBranch8, semester: stuSem8 = 3 } = student8;
console.log(stuName8, stuBranch8, stuSem8);

// Q8.5:
let order8 = { product: "Headphones", quantity: 2 };
let { product: orderProd8, quantity: orderQty8, deliveryStatus = "Pending" } = order8;
console.log(orderProd8, orderQty8, deliveryStatus);

// Q8.6 Output & Note:
// Aarav
// null
// India
// Missing properties are `undefined` (triggering defaults); `null` is an explicit value so defaults do not apply.

// Q8.7:
let event8 = { eventName: "TechFest", location: "Auditorium" };
let { eventName, location, date = "Not Announced", organizer = "College Committee" } = event8;
console.log(eventName, location, date, organizer);


// ==========================================
// 9. Nested Object Destructuring
// ==========================================

// Q9.1: Extracts values from inner objects inside a destructuring pattern without repeated dot chains.

// Q9.2 Output:
// Surat
// Gujarat

// Q9.3: Error - `location: city` renames `location` instead of destructuring `city` inside it.
let company9 = { name: "Tech Solutions", location: { city: "Pune", country: "India" } };
let { location: { city: compCity9 } } = company9;
console.log(compCity9);

// Q9.4:
let employee9 = { name: "Ravi", address: { street: "MG Road", city: "Ahmedabad" } };
let { address: { street: empStreet9, city: empCity9 } } = employee9;
console.log(empStreet9, empCity9);

// Q9.5:
let school9 = {
  schoolName: "St. Xavier's",
  principal: { name: "Mr. Verma", experience: 15 },
  location: { city: "Gandhinagar", state: "Gujarat" }
};
let { principal: { name: principalName9 }, location: { city: schoolCity9 } } = school9;
console.log(principalName9, schoolCity9);

// Q9.6:
let product9 = {
  name: "Smart TV",
  specifications: {
    screen: "55 inches",
    resolution: "4K",
    connectivity: { wifi: true, bluetooth: true }
  }
};
let {
  name: tvName9,
  specifications: {
    screen: tvScreen9,
    resolution: tvRes9,
    connectivity: { wifi: tvWifi9, bluetooth: tvBt9 }
  }
} = product9;
console.log(tvName9, tvScreen9, tvRes9, tvWifi9, tvBt9);

// Q9.7:
let college9 = {
  collegeName: "LDCE",
  department: { departmentName: "Computer", hod: "Dr. Patel" },
  contact: { email: "cs@ldce.ac.in", phone: "079-2630" }
};
let {
  collegeName,
  department: { departmentName, hod },
  contact: { email, phone }
} = college9;
console.log(collegeName, departmentName, hod, email, phone);


// ==========================================
// 10. Destructuring in Function Parameters
// ==========================================

// Q10.1: Unpacks incoming object fields directly in the parameter list for readable, self-documenting signatures.

// Q10.2 Output:
// Ishita lives in Mumbai

// Q10.3: Error - passed two separate arguments instead of a single object.
function showProduct10({ name, price }) {
  console.log(name);
  console.log(price);
}
showProduct10({ name: "Laptop", price: 50000 });

// Q10.4:
function showEmployee10({ name, department, salary }) {
  console.log(name, department, salary);
}
showEmployee10({ name: "Vikram", department: "QA", salary: 32000 });

// Q10.5:
function displayBook10({ title, author, price }) {
  console.log(`${title} - ${author} (Rs. ${price})`);
}
displayBook10({ title: "You Don't Know JS", author: "Kyle Simpson", price: 700 });

// Q10.6:
function calculateBill({ price, quantity, discount }) {
  const total = price * quantity;
  const finalAmount = total - discount;
  console.log(finalAmount);
  return finalAmount;
}
calculateBill({ price: 500, quantity: 3, discount: 150 });

// Q10.7:
function displayStudent10({ name, branch, address: { city, state } }) {
  console.log(name, branch, city, state);
}
displayStudent10({
  name: "Pooja",
  branch: "IT",
  address: { city: "Ahmedabad", state: "Gujarat" }
});