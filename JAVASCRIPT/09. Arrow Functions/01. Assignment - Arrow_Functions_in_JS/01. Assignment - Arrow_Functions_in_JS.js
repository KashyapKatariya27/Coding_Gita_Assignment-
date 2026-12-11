// Assignment: Arrow Functions in JS
// Each answer is inside { } so that repeated names do not clash.

// ================= Section 1: What Are Arrow Functions? =================

// Q1
// Output: Hello Students!

// Q2 (remove the word "function" and use const)
{
  const welcome = () => {
    console.log("Welcome to JavaScript");
  };
  welcome();
}

// Q3
// An arrow function is a shorter way to write a function, using =>.
// A normal function uses the "function" keyword, an arrow function does not.

// Q4
{
  const sayHello = () => {
    console.log("Hello Students!");
  };
  sayHello();
}

// Q5
{
  const introduce = () => {
    console.log("I am learning arrow functions");
  };
  introduce();
}

// ================= Section 2: Arrow Function Syntax =================

// Q1
// Output: 40

// Q2 (two parameters need parentheses)
{
  const multiply = (a, b) => {
    console.log(a * b);
  };
  multiply(4, 5);
}

// Q3
// const name = (parameters) => { body };
// const: stores the function in a variable that cannot be reassigned
// parameters: input values of the function
// =>: separates parameters from the body
// {}: holds the code that runs

// Q4
{
  const subtract = (a, b) => {
    console.log(a - b);
  };
  subtract(20, 8);
}

// Q5
{
  const sum = (a, b, c) => {
    console.log(a + b + c);
  };
  sum(10, 20, 30);
}

// ================= Section 3: Different Parameters =================

// Q1
// Output: 36

// Q2 (=> is missing)
{
  const greet = name => {
    console.log("Hello " + name);
  };
  greet("Rahul");
}

// Q3
// Optional: when there is exactly one simple parameter.
// Compulsory: with no parameters, two or more, a default value,
// destructuring or rest parameters.

// Q4
{
  const message = () => console.log("Learning JavaScript is fun!");
  message();
}

// Q5
{
  const hello = () => console.log("Hello!");
  const cube = n => console.log(n * n * n);
  const product = (a, b) => console.log(a * b);
  hello();
  cube(3);
  product(6, 7);
}

// ================= Section 4: Arrow Function with Return =================

// Q1
// Output: 56

// Q2 (return is missing)
{
  const divide = (a, b) => {
    return a / b;
  };
  console.log(divide(20, 5));
}

// Q3
// return sends a value back to the place where the function was called.
// If we forget it inside { }, the function returns undefined.

// Q4
{
  const square = num => {
    return num * num;
  };
  console.log(square(5));
}

// Q5
{
  const result = marks => {
    return marks >= 40 ? "Pass" : "Fail";
  };
  console.log(result(75));
  console.log(result(30));
}

// ================= Section 5: Implicit Return =================

// Q1
// Output: 24

// Q2 (remove return)
{
  const add = (a, b) => a + b;
  console.log(add(10, 15));
}

// Q3
// Implicit return: without { }, the expression is returned automatically.
// With { }, we must write the return keyword ourselves.

// Q4
{
  const square = num => num * num;
  console.log(square(4));
}

// Q5
{
  const average = (a, b) => (a + b) / 2;
  console.log(average(10, 20));
}

// ================= Section 6: Returning an Object =================

// Q1
// Output: { name: 'Rahul', age: 20 }

// Q2 (wrap the object in parentheses)
{
  const getStudent = () => ({
    name: "Rahul",
    age: 20
  });
  console.log(getStudent());
}

// Q3
// Without (), JavaScript reads { } as the function body, not as an object.

// Q4
{
  const createBook = (title, author) => ({ title, author });
  console.log(createBook("Wings of Fire", "A.P.J. Abdul Kalam"));
}

// Q5
{
  const getUser = () => ({ id: 101, name: "Krishna" });
  console.log(getUser());
}

// ================= Section 7: Default Parameters =================

// Q1
// Output:
// Hello Guest
// Hello Arjun

// Q2 (=> is missing)
{
  const greet = (name = "Guest") => {
    console.log("Hello " + name);
  };
  greet();
}

// Q3
// A default parameter is a value given in advance to a parameter.
// It is used when no argument is passed or undefined is passed.

// Q4
{
  const welcome = (name = "Student") => console.log(`Welcome, ${name}!`);
  welcome();
  welcome("Kashyap");
}

// Q5
{
  const add = (a, b = 10) => a + b;
  console.log(add(5));
  console.log(add(5, 20));
}

// ================= Section 8A: forEach() =================

// Q1
// Output: 10 20 30 40 (each on a new line)

// Q2 (=> is missing)
{
  const numbers = [5, 10, 15];
  numbers.forEach(num => {
    console.log(num * 2);
  });
}

// Q3
// forEach() runs a function once for every element.
// It does not return a new array, it returns undefined.

// Q4
{
  const fruits = ["Apple", "Banana", "Mango"];
  fruits.forEach(fruit => console.log(fruit));
}

// Q5
[2, 4, 6, 8].forEach(num => console.log(num * num));

// Q6
{
  const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
  ];
  students.forEach(s => console.log(`${s.name} scored ${s.marks} marks`));
}

// Q7
{
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 }
    ]
  };
  cart.items.forEach(item => console.log(`${item.product}: ${item.price * item.quantity}`));
}

// ================= Section 8B: map() =================

// Q1
// Output: [ 1, 4, 9, 16 ]

// Q2 (return is missing)
{
  const numbers = [10, 20, 30];
  const result = numbers.map(num => {
    return num + 5;
  });
  console.log(result);
}

// Q3
// map() returns a new array with the results.
// forEach() only runs a function on each element and returns undefined.

// Q4
console.log([5, 10, 15, 20].map(num => num + 10));

// Q5
console.log(["rahul", "krishna", "arjun"].map(name => name.toUpperCase()));

// Q6
{
  const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
  ];
  console.log(movies.map(movie => movie.title.toUpperCase()));
}

// Q7
{
  const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
  ];
  console.log(students.map(s => ({ name: s.name, updatedMarks: s.marks + 5 })));
}

// ================= Section 8C: filter() =================

// Q1
// Output: [ 20, 25, 30 ]

// Q2 (return is missing)
{
  const numbers = [5, 12, 18, 7, 25];
  const result = numbers.filter(num => {
    return num > 10;
  });
  console.log(result);
}

// Q3
// filter() selects elements that satisfy a condition.
// It returns a new array and does not change the original one.

// Q4
console.log([11, 14, 17, 20, 23, 26].filter(num => num % 2 === 0));

// Q5
{
  const marks = [75, 88, 92, 60, 85, 70];
  console.log(marks.filter(mark => mark > 80));
}

// Q6
{
  const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
  ];
  console.log(movies.filter(movie => movie.rating >= 8.5));
}

// Q7
{
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 },
      { product: "Headphones", price: 2500, quantity: 1 }
    ]
  };
  console.log(cart.items.filter(item => item.price * item.quantity > 2000));
}

// ================= Section 8D: reduce() =================

// Q1
// Output: Apple Banana Mango Apple Orange   (with a space at the end)

// Q2 (return is missing)
{
  const numbers = [5, 10, 15, 20];
  const total = numbers.reduce((sum, num) => {
    return sum + num;
  }, 0);
  console.log(total);
}

// Q3
// reduce() combines all elements of an array into one final value.
// It returns that value, which can be a number, string, object or array.

// Q4
{
  const str = "CodingGita";
  const frequency = str.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
  }, {});
  Object.entries(frequency).forEach(([char, count]) => console.log(`${char} : ${count}`));
}

// Q5
console.log([2, 3, 4, 5].reduce((product, num) => product * num, 1));

// Q6
{
  const cart = {
    id: 101,
    items: [
      { product: "Laptop", price: 45000, quantity: 1 },
      { product: "Mouse", price: 800, quantity: 2 },
      { product: "Keyboard", price: 1500, quantity: 1 },
      { product: "Headphones", price: 2500, quantity: 1 }
    ]
  };
  const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  console.log("Total cart amount:", total);
}

// Q7
{
  const data = {
    movies: [
      { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
      { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
      { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
      { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
      { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
  };
  const grouped = data.movies.reduce((acc, movie) => {
    if (!acc[movie.yearOfRelease]) {
      acc[movie.yearOfRelease] = [];
    }
    acc[movie.yearOfRelease].push(movie.name);
    return acc;
  }, {});
  Object.entries(grouped).forEach(([year, names]) => console.log(`${year} : ${names.join(", ")}`));
}