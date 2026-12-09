// Section 1: Primitive Types vs Reference Types

// Q1
var x = 50;
var y = x;
y = 100;

console.log(x);
console.log(y);

// Q2
// Primitive values store the actual value.
// When we assign one primitive variable to another, a separate copy is created.

// Q3
var a = "Hello";
var b = a;

b = "World";

console.log(a);
console.log(b);

// Q4
var num1 = 10;
var num2 = num1;

num2 = 20;

console.log(num1);
console.log(num2);

// A value copy creates an independent copy.
// A reference copy points to the same object.


// Section 2: Objects Are Stored by Reference

// Q1
var student1 = { name: "Arvind", age: 18 };
var student2 = student1;

student2.name = "Chetan";

console.log(student1.name);
console.log(student2.name);

// Q2
// When we assign one object to another variable, its reference is copied.
// Both variables point to the same object in memory.

// Q3
var profile = { name: "Vikram", age: 19, course: "CSE" };

var profile2 = profile;
var profile3 = profile;

profile3.course = "AI";

console.log(profile);

// Q4
var student = { name: "Rahul", age: 20, marks: 80 };

var s1 = student;
var s2 = student;
var s3 = student;

s1.name = "Amit";
s2.age = 21;
s3.marks = 95;

console.log(student);


// Section 3: Changes Affect the Same Object

// Q1
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;

s2.marks = 90;
s1.name = "Arvind Patel";

console.log(s1);
console.log(s2);

// Q2
// Both variables refer to the same object.
// Therefore, changing a property through one variable also changes it for the other.

// Q3
var student = { name: "Chirag", marks: 85 };
var display = student;

student.name = "Rahul";
display.marks = 95;

console.log(student);

// Q4
var obj1 = { name: "Karan", age: 20 };

var obj2 = obj1;

obj2.age = 25;

obj2 = { name: "Amit", age: 22 };

console.log(obj1);
console.log(obj2);

// The age change affected the original object.
// The new object assigned to obj2 does not affect obj1.


// Section 4: Arrays Work the Same Way

// Q1
var arr1 = [10, 20, 30];
var arr2 = arr1;

arr2.push(40);
arr1[0] = 100;

console.log(arr1);
console.log(arr2);

// Q2
// Arrays are reference types.
// When we assign an array to another variable, its reference is copied.

// Q3
var numbers = [5, 10, 15];

var numbers2 = numbers;

numbers2[0] = 100;
numbers2.push(20);

console.log(numbers);

// Q4
var a = [1, 2, 3];
var b = a;

a[0] = 10;
b.push(4);

console.log(a);


// Section 5: How to Make an Independent Copy

// Q1
var s1 = { name: "Harsh", marks: 88 };
var s2 = {};

s2.name = s1.name;
s2.marks = s1.marks;

s2.marks = 95;

console.log(s1.marks);
console.log(s2.marks);

// Q2
// Reference copy points to the same object.
// Manual copy creates a new object with separate properties.

// Q3
var original = { name: "Riya", marks: 92 };

var copy1 = original;

copy1.marks = 80;

console.log(original);
console.log(copy1);

var copy2 = {};
copy2.name = original.name;
copy2.marks = original.marks;

copy2.marks = 100;

console.log(original);
console.log(copy2);

// Q4
function copyObject(obj) {
    var newObj = {};

    newObj.name = obj.name;
    newObj.marks = obj.marks;

    return newObj;
}

var student = { name: "Rahul", marks: 85 };

var newStudent = copyObject(student);

newStudent.marks = 95;

console.log(student);
console.log(newStudent);


// Section 6: Common Mistakes

// Q1
var obj1 = { score: 50 };
var obj2 = obj1;

obj2.score = 80;

console.log(obj1.score);

// Q2
// Mistake 1: Assuming objects are copied independently.
// Actual: Both variables refer to the same object.

// Mistake 2: Assuming arrays are copied independently.
// Actual: Both variables refer to the same array.

// Mistake 3: Assuming changing one reference affects only that variable.
// Actual: Changes are visible through all references.

// Mistake 4: Assuming assigning a new object changes the original object.
// Actual: It only changes the reference of that variable.

// Q3
var list1 = [1, 2, 3];

var list2 = list1;

list2.push(4);

console.log(list1);
console.log(list2);

var list3 = [];

list3[0] = list1[0];
list3[1] = list1[1];
list3[2] = list1[2];
list3[3] = list1[3];

list3[0] = 100;

console.log(list1);
console.log(list3);

// Q4
function changeMarks(student) {
    student.marks = 95;
}

var student = { name: "Kashyap", marks: 80 };

changeMarks(student);

console.log(student);

// The original object changes because the function receives its reference.
// Both variables point to the same object in memory.