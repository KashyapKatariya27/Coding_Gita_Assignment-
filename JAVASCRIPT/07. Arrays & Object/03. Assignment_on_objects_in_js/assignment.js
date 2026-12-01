// Assignment: Objects in JavaScript
// Name: Kashyap Katariya

// ================= Section 1: What Is an Object? =================
console.log("===== Section 1 =====");
// 1.
{
    const book = {
        title: "Wings of Fire",
        author: "A. P. J. Abdul Kalam",
        pages: 180
    };
    console.log("1.1:", book);
}
// 2.
{
    const info = {
        name: "Kashyap",
        age: 18,
        isStudent: true
    };
    console.log("1.2:", info);
}
// 3.
{
    const person = {
        name: "Jenil",
        age: 19,
        isActive: true,
        hobbies: ["Cricket", "Coding"],
        address: {
            city: "Surat",
            pincode: 395007
        }
    };
    console.log("1.3:", person);
}
// 4.
{
    const full = {
        name: "Mahir",
        age: 20,
        isPassed: true,
        subjects: ["Maths", "Science"],
        address: {
            city: "Ahmedabad"
        },
        greet: function () {
            return "Hello, I am " + this.name;
        }
    };
    console.log("1.4:", full);
    console.log("1.4 method:", full.greet());
}
// 5.
{
    const student = {
        name: "Yashvi",
        greet: function () {
            return "Hello, my name is " + this.name;
        }
    };
    console.log("1.5:", student.greet());
}

// ================= Section 2: Why Do We Need Objects? =================
console.log("\n===== Section 2 =====");
// 1.
{
    const user = {
        name: "Rahul",
        age: 20,
        city: "Delhi"
    };
    console.log("2.1:", user);
}
// 2.
{
    const product = {
        name: "Laptop",
        price: 45000,
        available: true
    };
    console.log("2.2:", product);
}
// 3. Using an object is better because all the related data is kept together in one variable
//    with clear names, so the code is cleaner, easier to read and easier to pass around
//    than many separate variables.
// 4.
{
    const student = {
        name: "Priyesha",
        rollNo: 12,
        course: "B.Tech"
    };
    const book = {
        title: "JavaScript Basics",
        author: "Unknown",
        price: 350
    };
    console.log("2.4 Student:", student);
    console.log("2.4 Book:", book);
}
// 5.
{
    const car = {
        brand: "Tata",
        model: "Nexon",
        color: "Blue",
        year: 2023,
        price: 1200000
    };
    console.log("2.5:", car);
}

// ================= Section 3: Creating Objects =================
console.log("\n===== Section 3 =====");
// 1.
{
    const student = {
        name: "Arjun",
        age: 19,
        course: "CSE"
    };
    console.log("3.1:", student);
}
// 2.
{
    const obj = new Object();
    obj.name = "Krishna";
    obj.age = 21;
    obj.city = "Rajkot";
    console.log("3.2:", obj);
}
// 3.
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}
{
    const car1 = new Car("Honda", "City");
    const car2 = new Car("Hyundai", "Creta");
    console.log("3.3:", car1, car2);
}
// 4.
{
    const emp1 = {
        name: "Ravi",
        salary: 30000,
        department: "IT"
    };

    function Employee(name, salary, department) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    const emp2 = new Employee("Ravi", 30000, "IT");
    console.log("3.4 Literal:", emp1);
    console.log("3.4 Constructor:", emp2);
}
// 5.
{
    function Student(name, age, marks) {
        this.name = name;
        this.age = age;
        this.marks = marks;
    }
    const students = [
        new Student("Jenil", 19, 85),
        new Student("Mahir", 20, 78),
        new Student("Yashvi", 19, 92)
    ];
    console.log("3.5:", students);
}

// ================= Section 4: Accessing Object Properties =================
console.log("\n===== Section 4 =====");
// 1.
{
    const student = { name: "Jenil", age: 19 };
    console.log("4.1:", student.name, student.age);
}
// 2.
{
    const obj = { "first name": "Mahir", age: 20 };
    console.log("4.2:", obj["first name"]);
}
// 3.
{
    const student = { name: "Yashvi", age: 19 };
    const key = "name";
    console.log("4.3:", student[key]);
}
// 4.
{
    const phone = {
        brand: "Samsung",
        model: "S23",
        price: 60000,
        color: "Black",
        ram: 8
    };
    console.log("4.4 Dot:", phone.brand, phone.model, phone.price, phone.color, phone.ram);
    console.log("4.4 Bracket:", phone["brand"], phone["model"], phone["price"], phone["color"], phone["ram"]);
}
// 5.
{
    const student = { name: "Arjun", age: 19 };
    const key = "age";
    console.log("4.5 Correct (bracket):", student[key]);
    console.log("4.5 Incorrect (dot):", student.key); // undefined, because it looks for a property named "key"
}

// ================= Section 5: Adding New Properties =================
console.log("\n===== Section 5 =====");
// 1.
{
    const obj = { name: "Jenil", age: 19 };
    obj.city = "Surat";
    console.log("5.1:", obj);
}
// 2.
{
    const obj = { name: "Mahir" };
    obj["favourite subject"] = "Maths";
    console.log("5.2:", obj);
}
// 3.
{
    const obj = {};
    obj.a = 1;
    obj.b = 2;
    obj.c = 3;
    obj.d = 4;
    console.log("5.3:", obj);
}
// 4.
{
    const student = { name: "Yashvi" };
    student.age = 19;
    student["home town"] = "Vadodara";
    console.log("5.4:", student);
}
// 5.
{
    const obj = { name: "Arjun" };
    obj.age = 20;
    obj.city = "Rajkot";
    obj["course name"] = "B.Tech";
    obj["pin code"] = 360001;
    console.log("5.5:", obj);
}

// ================= Section 6: Updating Property Values =================
console.log("\n===== Section 6 =====");
// 1.
{
    const student = { name: "Jenil", age: 19 };
    student.age = 20;
    console.log("6.1:", student);
}
// 2.
{
    const student = { name: "Mahir", age: 19, city: "Surat" };
    student.age = 21;
    student["city"] = "Rajkot";
    console.log("6.2:", student);
}
// 3.
{
    const student = { name: "Yashvi", marks: 80, grade: "B" };
    console.log("6.3 Before:", student);
    student.marks = 92;
    student.grade = "A";
    console.log("6.3 After:", student);
}
// 4.
{
    const obj = { rollNo: 101 };
    console.log("6.4 Before:", obj.rollNo, typeof obj.rollNo);
    obj.rollNo = "One Hundred One";
    console.log("6.4 After:", obj.rollNo, typeof obj.rollNo);
    // Observation: JavaScript allows it, the type of the value changes from number to string.
}
// 5.
{
    const student = { name: "Arjun", age: 19, city: "Surat" };
    const newValues = { age: 20, city: "Ahmedabad" }; // new values given by the user
    for (const key in newValues) {
        student[key] = newValues[key];
    }
    console.log("6.5:", student);
}

// ================= Section 7: Deleting Properties =================
console.log("\n===== Section 7 =====");
// 1.
{
    const student = { name: "Jenil", age: 19, city: "Surat" };
    delete student.city;
    console.log("7.1:", student);
}
// 2.
{
    const obj = { a: 1 };
    const result = delete obj.xyz;
    console.log("7.2:", obj, "delete result:", result);
    // Observation: no error comes, delete returns true and the object stays same.
}
// 3.
{
    const obj = { a: 1, b: 2, c: 3, d: 4 };
    delete obj.a;
    delete obj.c;
    console.log("7.3:", obj);
}
// 4.
{
    const obj = { name: "Mahir", age: 20 };
    if ("age" in obj) {
        delete obj.age;
        console.log("7.4 age deleted:", obj);
    } else {
        console.log("7.4 age not found");
    }
}
// 5.
{
    const obj = { name: "Yashvi", age: 19 };
    delete obj.age;
    console.log("7.5:", obj.age);
    // Explanation: after deleting, the property does not exist anymore,
    // so accessing it gives undefined (no error).
}

// ================= Section 8: Objects Can Store Anything =================
console.log("\n===== Section 8 =====");
// 1.
{
    const obj = { name: "Jenil", skills: ["HTML", "CSS", "JS"] };
    console.log("8.1:", obj);
}
// 2.
{
    const obj = { name: "Mahir", address: { city: "Surat", state: "Gujarat" } };
    console.log("8.2:", obj);
}
// 3.
{
    const product = {
        name: "T-Shirt",
        colors: ["Red", "Blue", "Black"],
        manufacturer: {
            name: "ABC Textiles",
            country: "India"
        }
    };
    console.log("8.3:", product);
}
// 4.
{
    const student = {
        name: "Yashvi",
        course: "CSE",
        info: function () {
            return this.name + " is studying " + this.course;
        }
    };
    console.log("8.4:", student.info());
}
// 5.
{
    const obj = {
        name: "Arjun",
        age: 20,
        hobbies: ["Cricket", "Music"],
        address: { city: "Rajkot" },
        intro: function () {
            return "I am " + this.name + " from " + this.address.city;
        }
    };
    console.log("8.5:", obj.intro());
    console.log("8.5:", obj.name, obj.hobbies[0], obj.address.city);
}

// ================= Section 9: Methods & the this Keyword =================
console.log("\n===== Section 9 =====");
// 1.
{
    const obj = {
        sayHi: function () {
            console.log("Hi, welcome to JavaScript objects!");
        }
    };
    obj.sayHi();
}
// 2.
{
    const person = {
        name: "Jenil",
        showName: function () {
            console.log("My name is " + this.name);
        }
    };
    person.showName();
}
// 3.
{
    const student = {
        name: "Mahir",
        marks: 78,
        getDetails: function () {
            return "Name: " + this.name + ", Marks: " + this.marks;
        }
    };
    console.log("9.3:", student.getDetails());
}
// 4.
{
    const student = {
        name: "Yashvi",
        marks: 35,
        hasPassed: function () {
            if (this.marks >= 40) {
                return this.name + " has passed";
            } else {
                return this.name + " has failed";
            }
        }
    };
    console.log("9.4:", student.hasPassed());
}
// 5.
{
    const person = {
        firstName: "Arjun",
        lastName: "Patel",
        age: 20,
        fullName: function () {
            return this.firstName + " " + this.lastName;
        },
        isAdult: function () {
            return this.age >= 18;
        }
    };
    console.log("9.5:", person.fullName(), "| Adult:", person.isAdult());
}

// ================= Section 10: Looping Through an Object =================
console.log("\n===== Section 10 =====");
const sample = { name: "Jenil", age: 19, city: "Surat", marks: 85 };
// 1.
console.log("10.1 Keys:");
for (const key in sample) {
    console.log(key);
}
// 2.
console.log("10.2 Values:");
for (const key in sample) {
    console.log(sample[key]);
}
// 3.
console.log("10.3 key: value");
for (const key in sample) {
    console.log(key + ": " + sample[key]);
}
// 4.
{
    let count = 0;
    for (const key in sample) {
        count++;
    }
    console.log("10.4 Total properties:", count);
}
// 5.
console.log("10.5 Only number values:");
for (const key in sample) {
    if (typeof sample[key] === "number") {
        console.log(key + ": " + sample[key]);
    }
}

// ================= Section 11: Nested Objects =================
console.log("\n===== Section 11 =====");
// 1.
{
    const student = {
        name: "Mahir",
        address: { city: "Ahmedabad", pincode: 380001 }
    };
    console.log("11.1:", student);
}
// 2.
{
    const student = {
        name: "Yashvi",
        address: { city: "Vadodara", pincode: 390001 }
    };
    console.log("11.2:", student.address.city);
}
// 3.
{
    const company = {
        name: "Tech Solutions",
        address: { city: "Surat", pincode: 395003 },
        employees: ["Jenil", "Arjun", "Krishna"]
    };
    console.log("11.3:", company);
}
// 4.
{
    const address = { city: "Rajkot", state: "Gujarat", pincode: 360001 };
    console.log("11.4:");
    for (const key in address) {
        console.log(key + ": " + address[key]);
    }
}
// 5.
{
    const deep = {
        level1: {
            level2: {
                level3: "Innermost value"
            }
        }
    };
    console.log("11.5:", deep.level1.level2.level3);
}

// ================= Section 12: Array of Objects =================
console.log("\n===== Section 12 =====");
// 1.
{
    const students = [
        { name: "Jenil", marks: 85 },
        { name: "Mahir", marks: 78 },
        { name: "Yashvi", marks: 92 }
    ];
    console.log("12.1:", students[0].name);
}
// 2.
{
    const students = [
        { name: "Jenil", marks: 85 },
        { name: "Mahir", marks: 78 },
        { name: "Yashvi", marks: 92 }
    ];
    console.log("12.2:");
    for (let i = 0; i < students.length; i++) {
        console.log(students[i].name + " - " + students[i].marks);
    }
}
// 3.
{
    const products = [
        { name: "Laptop", price: 45000 },
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 }
    ];
    console.log("12.3:");
    for (let i = 0; i < products.length; i++) {
        console.log(products[i].name);
    }
}
// 4.
{
    const students = [
        { name: "Jenil", marks: 85 },
        { name: "Mahir", marks: 78 },
        { name: "Yashvi", marks: 92 },
        { name: "Arjun", marks: 66 }
    ];
    let top = students[0];
    for (let i = 1; i < students.length; i++) {
        if (students[i].marks > top.marks) {
            top = students[i];
        }
    }
    console.log("12.4 Highest marks:", top.name, top.marks);
}
// 5.
{
    const students = [
        { name: "Jenil", marks: 85 },
        { name: "Mahir", marks: 78 },
        { name: "Yashvi", marks: 92 },
        { name: "Arjun", marks: 66 },
        { name: "Krishna", marks: 74 }
    ];
    let total = 0;
    for (let i = 0; i < students.length; i++) {
        total += students[i].marks;
    }
    console.log("12.5 Average marks:", total / students.length);
}

// ================= Section 13: Objects vs Arrays =================
console.log("\n===== Section 13 =====");
// 1. Object is correct when we store details of one thing:
{
    const student = { name: "Jenil", age: 19, city: "Surat" };
    console.log("13.1:", student);
}
// 2. Array is correct when we store a list of similar items:
{
    const fruits = ["Apple", "Banana", "Mango"];
    console.log("13.2:", fruits);
}
// 3.
{
    const book = { title: "Wings of Fire", author: "A. P. J. Abdul Kalam" };
    const books = [
        { title: "Book One", author: "Author One" },
        { title: "Book Two", author: "Author Two" },
        { title: "Book Three", author: "Author Three" }
    ];
    console.log("13.3 Single book:", book);
    console.log("13.3 Books:", books);
}
// 4. An array stores a list of values in order and we access them with number indexes
//    (fruits[0]), but an object stores data as key-value pairs and we access them with
//    names (student.name).
// 5. List of employees -> array (many similar items in an order, we can loop through them).
//    Details of one employee -> object (different details like name, salary, department
//    with proper names). For a real situation we can also use an array of objects.

// ================= Section 14: Checking Properties & Getting Keys / Values =================
console.log("\n===== Section 14 =====");
const person14 = { name: "Mahir", age: 20, city: "Surat" };
// 1.
console.log("14.1:", "age" in person14);
// 2.
console.log("14.2:", Object.keys(person14));
// 3.
console.log("14.3 Values:", Object.values(person14));
console.log("14.3 Entries:", Object.entries(person14));
// 4.
{
    const key = "salary";
    if (key in person14) {
        console.log("14.4:", person14[key]);
    } else {
        console.log("14.4: Not found");
    }
}
// 5.
console.log("14.5 Number of properties:", Object.keys(person14).length);

// ================= Section 15: Complete Example =================
console.log("\n===== Section 15 =====");
// 1.
{
    const student = {
        name: "Jenil",
        scores: [80, 90, 70],
        getTotal: function () {
            let total = 0;
            for (let i = 0; i < this.scores.length; i++) {
                total += this.scores[i];
            }
            return total;
        }
    };
    console.log("15.1 Total:", student.getTotal());
}
// 2. Works for any number of scores because it uses this.scores.length
{
    const student = {
        name: "Mahir",
        scores: [75, 85, 95, 65, 80],
        getAverage: function () {
            let total = 0;
            for (let i = 0; i < this.scores.length; i++) {
                total += this.scores[i];
            }
            return total / this.scores.length;
        }
    };
    console.log("15.2 Average:", student.getAverage());
}
// 3.
{
    const student = {
        name: "Yashvi",
        marks: [88, 92, 79],
        getResult: function () {
            let total = 0;
            for (let i = 0; i < this.marks.length; i++) {
                total += this.marks[i];
            }
            return {
                total: total,
                average: total / this.marks.length
            };
        }
    };
    const result = student.getResult();
    console.log("15.3 Total:", result.total, "Average:", result.average);
}
// 4.
{
    const student = {
        name: "Arjun",
        scores: [55, 90, 72, 68],
        getHighest: function () {
            let highest = this.scores[0];
            for (let i = 1; i < this.scores.length; i++) {
                if (this.scores[i] > highest) {
                    highest = this.scores[i];
                }
            }
            return highest;
        }
    };
    console.log("15.4 Highest score:", student.getHighest());
}
// 5.
{
    const student = {
        name: "Krishna",
        scores: [85, 90, 80],
        getAverage: function () {
            let total = 0;
            for (let i = 0; i < this.scores.length; i++) {
                total += this.scores[i];
            }
            return total / this.scores.length;
        },
        getGrade: function () {
            const avg = this.getAverage();
            if (avg >= 80) {
                return "A";
            } else if (avg >= 60) {
                return "B";
            } else {
                return "C";
            }
        }
    };
    console.log("15.5 Average:", student.getAverage(), "Grade:", student.getGrade());
}

// ================= Section 16: Common Mistakes =================
console.log("\n===== Section 16 =====");
// 1.
{
    const student = { name: "Jenil", age: 19 };
    const key = "name";
    console.log("16.1 Wrong  (student.key):", student.key);   // undefined
    console.log("16.1 Correct (student[key]):", student[key]); // Jenil
}
// 2.
{
    const obj = { "full name": "Mahir Patel" };
    console.log("16.2:", obj["full name"]);
    // obj.full name  -> this is a syntax error, so bracket notation is needed
}
// 3. We should not depend on the order of properties because an object is meant to be
//    accessed by key names and not by position. The order can change in some cases,
//    for example, keys that are whole numbers always come first in ascending order:
{
    const obj = { b: "second", 2: "two", a: "first", 1: "one" };
    console.log("16.3:", Object.keys(obj)); // [ '1', '2', 'b', 'a' ]
}
// 4.
{
    // Incorrect: arrow function does not have its own this, so this.name is not the object's name
    const wrong = {
        name: "Yashvi",
        sayName: () => {
            return "Name is " + this.name;
        }
    };
    console.log("16.4 Wrong:", wrong.sayName()); // Name is undefined

    // Incorrect: forgetting this inside a normal method
    // sayName: function () { return name; }  -> looks for a normal variable called name

    // Correct: use a normal function and this
    const correct = {
        name: "Yashvi",
        sayName: function () {
            return "Name is " + this.name;
        }
    };
    console.log("16.4 Correct:", correct.sayName());
}
// 5. Incorrect code (3 mistakes):
//    const student = {
//        name: "Arjun"
//        age: 19,                       // mistake 1: missing comma after "Arjun"
//        show: function () {
//            return name + age;         // mistake 2: should be this.name + this.age
//        }
//    };
//    console.log(student.Name);         // mistake 3: wrong case, property is "name"
//
//    Fixed code:
{
    const student = {
        name: "Arjun",
        age: 19,
        show: function () {
            return this.name + " " + this.age;
        }
    };
    console.log("16.5:", student.show());
    console.log("16.5:", student.name);
}