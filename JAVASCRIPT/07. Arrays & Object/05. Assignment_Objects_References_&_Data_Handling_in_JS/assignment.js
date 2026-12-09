// Section 1: Reference Datatype & Value Datatype

// Q1
var score = 85;
var newScore = score;
newScore = 95;
console.log(score);
console.log(newScore);

// Q2
var student = { name: "Chetan", age: 21 };
var temp = student;
temp.name = "Rahul";
console.log(student);
console.log(temp);

// Q3
var marks = [70, 80, 90];
var copyMarks = marks;
copyMarks.push(95);
console.log(marks);
console.log(copyMarks);

// Q4
var city = "Pune";
var newCity = city;
newCity = "Mumbai";
console.log(city);
console.log(newCity);

// Q5
var a = 40;
var b = a;
b = 60;
console.log(a);
console.log(b);

// Q6
var obj1 = { name: "Priya" };
var obj2 = obj1;
obj2.name = "Sneha";
console.log(obj1.name);

// Q7
// Value datatype creates a separate copy.
// Reference datatype shares the same object.

var number1 = 10;
var number2 = number1;
number2 = 20;
console.log(number1);
console.log(number2);

var person1 = { name: "Amit" };
var person2 = person1;
person2.name = "Raj";
console.log(person1.name);


// Section 2: Call by Value & Call by Reference

// Q1
function updateNumber(num) {
    num = 100;
}
var number = 50;
updateNumber(number);
console.log(number);

// Q2
function updateStudent(student) {
    student.marks = 95;
}
var studentData = { name: "Chetan", marks: 80 };
updateStudent(studentData);
console.log(studentData);

// Q3
function addCourse(arr) {
    arr.push("JavaScript");
}
var courses = ["HTML", "CSS"];
addCourse(courses);
console.log(courses);

// Q4
function replaceObject(obj) {
    obj = { name: "Rahul", age: 22 };
}
var user = { name: "Amit", age: 20 };
replaceObject(user);
console.log(user);

// Q5
function change(x) {
    x = 200;
}
var num = 50;
change(num);
console.log(num);

// Q6
function update(obj) {
    obj.city = "Delhi";
}
var person = { city: "Jaipur" };
update(person);
console.log(person.city);

// Q7
// JavaScript passes values to functions.
// Objects share the same reference when passed to functions.
// This is called Call by Sharing.


// Section 3: Immutability & Mutability

// Q1
var user = { name: "Meera" };
user.name = "Ananya";
console.log(user);

// Q2
var colors = ["Red", "Blue"];
colors.push("Green");
console.log(colors);

// Q3
var student = { name: "Amit", marks: 80 };
Object.freeze(student);
student.marks = 95;
student.city = "Ahmedabad";
console.log(student);

// Q4
var numbers = [10, 20, 30];
Object.freeze(numbers);

try {
    numbers.push(40);
    numbers[0] = 100;
}
catch (error) {
    console.log("Array is frozen");
}
console.log(numbers);

// Q5
var str = "Hello";
str[0] = "h";
console.log(str);

// Q6
var book = { title: "JS" };
Object.freeze(book);
book.title = "JavaScript";
book.pages = 300;
console.log(book);

// Q7
// Mutable data can be changed.
// Immutable data cannot be changed.
// Object.freeze() makes an object immutable at the first level.


// Section 4: Useful Object Built-in Methods

// Q1
var student = {
    name: "Ravi",
    age: 20,
    course: "CSE"
};
console.log(Object.keys(student));

// Q2
var employee = {
    name: "Amit",
    salary: 25000,
    city: "Surat"
};
console.log(Object.values(employee));

// Q3
var car = {
    brand: "Tata",
    model: "Nexon",
    price: 900000
};

var entries = Object.entries(car);

for (var i = 0; i < entries.length; i++) {
    console.log(entries[i]);
}

// Q4
var objA = { name: "Karan", age: 21 };
var objB = { course: "CSE", city: "Ahmedabad" };

var combined = Object.assign({}, objA, objB);
console.log(combined);

// Q5
var car = {
    brand: "Tata",
    model: "Nexon",

    info: function() {
        console.log(this.brand + " " + this.model);
    }
};

car.info();

// Q6
var user = { name: "Rohan", age: 22 };

console.log("name" in user);
console.log("city" in user);

// Q7
// The this keyword refers to the current object.

var mobile = {
    brand: "Samsung",
    model: "S24",

    show: function() {
        console.log(this.brand + " " + this.model);
    }
};

mobile.show();


// Section 5: Copying Objects & Arrays

// Q1
var s1 = { name: "Riya", marks: 85 };
var s2 = Object.assign({}, s1);

s2.marks = 95;

console.log(s1);
console.log(s2);

// Q2
var person1 = { name: "Amit", age: 20 };
var person2 = { ...person1 };

person2.name = "Rahul";

console.log(person1);
console.log(person2);

// Q3
var arr1 = [10, 20, 30];
var arr2 = arr1.slice();

arr2.push(40);

console.log(arr1);
console.log(arr2);

// Q4
var values1 = [1, 2, 3];
var values2 = [...values1];

values2[0] = 100;

console.log(values1);
console.log(values2);

// Q5
var obj1 = { x: 10 };
var obj2 = Object.assign({}, obj1);

obj2.x = 20;

console.log(obj1.x);
console.log(obj2.x);

// Q6
var a = [1, 2, 3];
var b = [...a];

b.push(4);

console.log(a);
console.log(b);

// Q7
// Assignment copies the reference.
// Object.assign() and spread create a new shallow copy.


// Section 6: JSON

// Q1
var student = {
    name: "Ravi",
    age: 21,
    city: "Pune"
};

var jsonString = JSON.stringify(student);
console.log(jsonString);

// Q2
var parsedStudent = JSON.parse(jsonString);
console.log(parsedStudent.name);

// Q3
var original = { name: "Meera", age: 20 };

var json = JSON.stringify(original);
var parsed = JSON.parse(json);

parsed.age = 21;

console.log(original);
console.log(parsed);

// Q4
var jsonData = '{"name":"Amit","marks":90}';

var studentData = JSON.parse(jsonData);
console.log(studentData.marks);

// Q5
var student = { name: "Sneha", marks: 91 };

var str = JSON.stringify(student);
console.log(str);

// Q6
var jsonStr = '{"name":"Ravi","age":23}';

var obj = JSON.parse(jsonStr);
console.log(obj.name);

// Q7
// JavaScript objects are used in JavaScript code.
// JSON is used to store and transfer data.
// JSON does not support functions.


// Section 7: Shallow Copy vs Deep Copy

// Q1
var original = {
    name: "Amit",
    address: { city: "Surat" }
};

var shallow = Object.assign({}, original);

shallow.address.city = "Ahmedabad";

console.log(original);

// Q2
var original = {
    name: "Riya",
    address: { city: "Surat" }
};

var deep = JSON.parse(JSON.stringify(original));

deep.address.city = "Rajkot";

console.log(original);

// Q3
var original = {
    name: "Karan",
    skills: ["HTML", "CSS"]
};

var shallow = Object.assign({}, original);

shallow.skills.push("JavaScript");

console.log(original);

// Q4
var original = {
    name: "Meera",
    address: { city: "Pune" }
};

var shallow = Object.assign({}, original);
var deep = JSON.parse(JSON.stringify(original));

shallow.address.city = "Delhi";
deep.address.city = "Mumbai";

console.log(original);
console.log(shallow);
console.log(deep);

// Q5
var original = {
    name: "Priya",
    address: { city: "Surat" }
};

var shallow = Object.assign({}, original);

shallow.address.city = "Ahmedabad";

console.log(original.address.city);

// Q6
var original = {
    name: "Priya",
    address: { city: "Surat" }
};

var deep = JSON.parse(JSON.stringify(original));

deep.address.city = "Rajkot";

console.log(original.address.city);

// Q7
// Shallow copy copies first-level properties.
// Deep copy creates separate copies of nested objects.
// Deep copy is useful when we do not want changes in the original.


// Section 8: Nested Objects, Arrays of Objects & Complex Structures

// Q1
var student = {
    name: "Ravi",
    address: {
        city: "Ahmedabad",
        pincode: 380001
    }
};

console.log(student.address.city);

// Q2
var students = [
    { name: "Amit", marks: 80 },
    { name: "Riya", marks: 90 },
    { name: "Karan", marks: 85 }
];

console.log(students[1].name);

// Q3
students.push({ name: "Meera", marks: 88 });
students[0].marks = 95;

console.log(students);

// Q4
var batch = {
    batchName: "CSE-A",

    students: [
        { name: "Rahul", marks: 80 },
        { name: "Priya", marks: 90 }
    ]
};

console.log(batch.students[0].name);

// Q5
var student = {
    name: "Rohan",
    address: {
        city: "Pune",
        pincode: 411001
    }
};

console.log(student.address.city);

student.address.city = "Mumbai";

console.log(student.address.city);

// Q6
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 }
];

students.push({ name: "Ananya", marks: 92 });

console.log(students[2].name);

// Q7
// A nested object is an object inside another object.
// An array of objects stores multiple related records.


// Section 8 (Additional): Nested Objects

// Q1
var book = {
    title: "JavaScript Basics",
    publisher: {
        name: "Tech Books",
        year: 2024
    }
};

console.log(book.publisher.name);

// Q2
var order = {
    orderId: 101,
    customer: {
        name: "Kabir",
        address: {
            city: "Pune",
            pincode: 411001
        }
    }
};

order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "City Center";

console.log(order);

// Q3
var hotel = {
    name: "Sea View",
    location: {
        city: "Goa",
        pincode: 403001,
        state: "Goa"
    }
};

delete hotel.location.pincode;

console.log(hotel);

// Q4
var movie = {
    title: "Inception",
    details: {
        director: "Nolan",
        year: 2010
    }
};

movie.details.year = 2010;
movie.details.rating = 8.8;

console.log(movie.details);

// Q5
var product = {
    id: 501,
    info: {
        brand: "Sony",
        price: 45000
    }
};

delete product.info.price;

console.log(product.info.brand);
console.log(product.info.price);


// Section 8 (Additional): Arrays of Objects

// Q1
var books = [
    { title: "Book One", price: 300 },
    { title: "Book Two", price: 400 },
    { title: "Book Three", price: 500 },
    { title: "Book Four", price: 600 }
];

console.log(books[2].title);

// Q2
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];

products.push({ name: "Smartwatch", price: 8000 });
products[0].price = 55000;

console.log(products);

// Q3
var movies = [
    { title: "Interstellar", rating: 8.6 },
    { title: "Inception", rating: 8.8 },
    { title: "Tenet", rating: 7.5 },
    { title: "Dunkirk", rating: 7.8 },
    { title: "Gravity", rating: 8.7 }
];

var goodMovies = movies.filter(function(movie) {
    return movie.rating >= 8;
});

goodMovies.sort(function(a, b) {
    return b.rating - a.rating;
});

console.log(goodMovies);

// Q4
var cars = [
    { brand: "Hyundai", price: 900000 },
    { brand: "Tata", price: 750000 },
    { brand: "Honda", price: 1100000 },
    { brand: "Maruti", price: 650000 }
];

cars.sort(function(a, b) {
    return a.price - b.price;
});

console.log(cars);

// Q5
var courses = [
    { name: "HTML", fees: 3000 },
    { name: "CSS", fees: 2500 },
    { name: "JavaScript", fees: 5000 },
    { name: "React", fees: 7000 }
];

var totalFees = 0;

for (var i = 0; i < courses.length; i++) {
    totalFees = totalFees + courses[i].fees;
}

var averageFees = totalFees / courses.length;

console.log(totalFees);
console.log(averageFees);

// Q6
var books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 }
];

books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;

console.log(books[2].title);
console.log(books[0].price);

// Q7
var orders = [
    { id: 1, amount: 1500 },
    { id: 2, amount: 2200 },
    { id: 3, amount: 1800 }
];

var result = [];

for (var i = 0; i < orders.length; i++) {
    if (orders[i].amount > 1600) {
        result.push(orders[i]);
    }
}

console.log(result.length);


// Section 8 (Additional): Objects Inside Objects and Arrays

// Q1
var library = {
    name: "City Library",

    books: [
        { title: "Book One", author: "Amit" },
        { title: "Book Two", author: "Riya" }
    ]
};

console.log(library.books[1].author);

// Q2
var store = {
    name: "Tech World",

    customers: [
        { name: "Ravi", city: "Delhi" },
        { name: "Sneha", city: "Jaipur" },
        { name: "Harsh", city: "Mumbai" }
    ]
};

console.log(store.customers[1].city);

// Q3
var shop = {
    shopName: "Gadget Hub",

    items: [
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 12000 }
    ]
};

shop.items[1].price = 1800;

console.log(shop.items);

// Q4
var college = {
    name: "Code Institute",

    batches: [
        { id: "A1", strength: 30 },
        { id: "B1", strength: 25 }
    ]
};

college.batches[1].strength = 28;

console.log(college.batches[1].id);
console.log(college.batches[1].strength);

// Q5
var platform = {
    name: "LearnHub",

    courses: [
        { title: "Python", duration: 40 },
        { title: "Java", duration: 50 },
        { title: "C++", duration: 45 }
    ]
};

var total = 0;

for (var i = 0; i < platform.courses.length; i++) {
    total = total + platform.courses[i].duration;
}

console.log(total);

// Q6
var products = [
    { name: "Headphones", price: 2500 },
    { name: "Smartwatch", price: 8000 },
    { name: "Speaker", price: 3500 },
    { name: "Camera", price: 22000 },
    { name: "Powerbank", price: 1500 }
];

var cheapProducts = products.filter(function(product) {
    return product.price < 20000;
});

cheapProducts.sort(function(a, b) {
    return a.price - b.price;
});

console.log(cheapProducts);

// Q7
var movies = [
    { title: "Avatar", rating: 7.8 },
    { title: "Endgame", rating: 8.4 },
    { title: "Joker", rating: 8.4 },
    { title: "Tenet", rating: 7.4 },
    { title: "Dune", rating: 8.0 }
];

movies.sort(function(a, b) {
    return b.rating - a.rating;
});

var movieTitles = movies.filter(function(movie) {
    return movie.rating >= 8;
}).map(function(movie) {
    return movie.title;
});

console.log(movies);
console.log(movieTitles);