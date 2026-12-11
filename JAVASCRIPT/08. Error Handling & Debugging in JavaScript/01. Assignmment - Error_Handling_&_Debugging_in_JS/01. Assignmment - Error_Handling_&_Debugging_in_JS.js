// Assignment: Error Handling and Debugging in JavaScript
// Broken code is kept in comments so that this file runs without stopping.

// ================= Section 1: What is an Error? =================

// Q1
// Output:
// Start
// Uncaught ReferenceError: studentName is not defined
// ("End" is not printed because the program stops at the error.)

// Q2
// An error is a problem in code that stops it from running or gives a wrong result.
// Learning to find and fix errors helps us build programs that work correctly,
// save time, and do not crash for users.

// Q3
// console.log("Application started");
// console.log(score);
// console.log("Application ended");
// Output:
// Application started
// Uncaught ReferenceError: score is not defined

// Q4
// Wrong version:
// let myName = "Kashyap";
// console.log(myNmae);   // ReferenceError: myNmae is not defined
// Correct version:
{
  let myName = "Kashyap";
  console.log(myName);
}

// Q5
// Wrong version:
// displayResult();
// Error: Uncaught ReferenceError: displayResult is not defined
// Fixed version:
{
  function displayResult() {
    console.log("Result: Pass");
  }
  displayResult();
}

// ================= Section 2: Types of Errors =================

// Q1
// Output: 20
// Division happens first: 10 + (20 / 2). For the real average use (a + b) / 2 = 15.

// Q2
// Syntax Error: code breaks the language rules, so it does not run at all.
//   Example: console.log("Hi"
// Runtime Error: code is written correctly but fails while running.
//   Example: console.log(abc);   // abc is not declared
// Logical Error: code runs with no error message but gives a wrong result.
//   Example: let average = a + b / 2;

// Q3
// Program 1: console.log("Hello"
// Error: SyntaxError: missing ) after argument list
// Program 2: console.log(city);
// Error: ReferenceError: city is not defined

// Q4
// Program 1:
// let user = null;
// console.log(user.name);
// Error: TypeError: Cannot read properties of null (reading 'name')
// Program 2:
// let price = 10.5;
// console.log(price.toFixed(200));
// Error: RangeError: toFixed() digits argument must be between 0 and 100

// Q5
{
  let arr = [10, 20, 30, 40];

  console.log("Wrong loop:");       // prints 20 30 40
  for (let i = 1; i < arr.length; i++) {
    console.log(arr[i]);
  }

  console.log("Correct loop:");     // prints 10 20 30 40
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

// ================= Section 3: Reading Error Messages =================

// Q1
// Error type: ReferenceError
// Problem: discount is not defined
// Line number: 9 (in script.js)

// Q2
// Reading the full message shows exactly what to fix instead of guessing.
// It gives: 1) error type  2) description of the problem  3) file and line number.

// Q3
// Program (script.js):
// let price = 100;
// console.log(total);
// Error:
// Uncaught ReferenceError: total is not defined
//     at script.js:2
// Error type: ReferenceError
// Description: total is not defined
// Location: script.js, line 2

// Q4
// let student = null;
// console.log(student.name);
// Error:
// Uncaught TypeError: Cannot read properties of null (reading 'name')
//     at script.js:2
// Uncaught = the error was not handled by try...catch
// TypeError = a value was used in a wrong way
// Cannot read properties of null = null has no properties
// (reading 'name') = the property we tried to read
// script.js:2 = file name and line number

// Q5
// Wrong version:
// const city = "Surat";
// city = "Ahmedabad";
// Error: TypeError: Assignment to constant variable.
// Correct version:
{
  let city = "Surat";
  city = "Ahmedabad";
  console.log(city);
}

// ================= Section 4: try...catch =================

// Q1
// Output:
// Something went wrong
// Program continues

// Q2
// try...catch handles errors so the program does not crash.
// When an error occurs, the remaining code in try is skipped and control goes to catch.

// Q3
try {
  console.log(username);
} catch (error) {
  console.log("Username is not defined");
}

// Q4
try {
  let text = null;
  text.toUpperCase();
} catch (error) {
  console.log(error.message);
}

// Q5
try {
  let num = parseInt("Hello");
  if (isNaN(num)) {
    throw new Error("Please enter a valid number");
  }
  console.log(num);
} catch (error) {
  console.log(error.message);
}
console.log("Program continues");

// ================= Section 5: try...catch...finally =================

// Q1
// Output:
// Finally runs
// From try

// Q2
// finally is used for cleanup code that must always run.
// With return in try: finally runs first, then the function returns.
// With re-throw in catch: finally runs first, then the error is passed outward.

// Q3
{
  function getValue() {
    try {
      return "Value from try";
    } finally {
      console.log("Cleanup done");
    }
  }
  console.log(getValue());
}
// Output order: Cleanup done, Value from try

// Q4
try {
  try {
    console.log("Inside try");
    throw new Error("Something failed");
  } catch (error) {
    console.log("Inside catch");
    throw error;
  } finally {
    console.log("Finally runs");
  }
} catch (error) {
  console.log("Outer catch:", error.message);
}
// Output order: Inside try, Inside catch, Finally runs, Outer catch: Something failed

// Q5
try {
  console.log("Task started");
  console.log(taskData);
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Task finished");
}

// ================= Section 6: throw =================

// Q1
// Output: Caught: Invalid input

// Q2
// throw is used to create our own error. Use it when the code is valid JavaScript
// but the data is not acceptable, like negative age or divide by zero.

// Q3
try {
  let marks = parseInt("ABC");
  if (isNaN(marks)) {
    throw "Invalid marks";
  }
} catch (error) {
  console.log(error);
}

// Q4
{
  function divide(a, b) {
    if (b === 0) {
      throw "Cannot divide by zero";
    }
    return a / b;
  }
  try {
    console.log(divide(10, 0));
  } catch (error) {
    console.log(error);
  }
}

// Q5
{
  function checkAge(age) {
    if (age < 0) {
      throw "Age cannot be negative";
    }
    if (age > 120) {
      throw "Age cannot be more than 120";
    }
    return "Valid age";
  }
  for (let age of [-5, 150]) {
    try {
      console.log(checkAge(age));
    } catch (error) {
      console.log(error);
    }
  }
}

// ================= Section 7: The Error Object =================

// Q1
// Output:
// ReferenceError
// x is not defined

// Q2
// name: type of error (ReferenceError, TypeError, etc.)
// message: description of what went wrong
// stack: where the error happened (file, line and call order)

// Q3
try {
  console.log(y);
} catch (error) {
  console.log("Name:", error.name);
  console.log("Message:", error.message);
}

// Q4
try {
  let value = 5;
  value.toFixed(200);
} catch (error) {
  console.log("Name:", error.name);
  console.log("Message:", error.message);
}

// Q5
try {
  console.log(z);
} catch (error) {
  console.log(error.name + ": " + error.message);
}
try {
  let data = null;
  console.log(data.id);
} catch (error) {
  console.log(error.name + ": " + error.message);
}

// ================= Section 8: Debugging Techniques =================

// Q1
// Output:
// Total calculated      (normal message)
// Value is missing      (yellow warning in browser)
// Calculation failed    (red error in browser)

// Q2
// console.log(): general information and checking values.
// console.warn(): something may be wrong but the program can continue.
// console.error(): something has failed.
// debugger: pauses the code at that line when DevTools is open.

// Q3
{
  let total = 0;
  console.log("Start:", total);
  total += 45;
  console.log("After 45:", total);
  total += 55;
  console.log("After 55:", total);
  total += 65;
  console.log("Final total:", total);
}

// Q4
{
  let email = "";
  let balance = -100;
  if (!email) {
    console.warn("Warning: email is missing");
  }
  if (balance < 0) {
    console.error("Error: balance cannot be negative");
  }
}

// Q5
{
  function addNumbers(a, b) {
    debugger;
    let sum = a + b;
    return sum;
  }
  console.log(addNumbers(5, 10));
}
// Steps in Chrome DevTools:
// 1. Open the HTML page that loads this script in Chrome.
// 2. Press F12 (or Ctrl + Shift + I) to open DevTools.
// 3. Reload the page. The code pauses at the debugger line.
// 4. Open the Sources tab.
// 5. Check variable values in the Scope panel or hover over a variable.
// 6. Press F10 to run one line at a time.
// 7. Press F8 to resume.

// ================= Section 9: Common Beginner Mistakes =================

// Q1
// Error: ReferenceError: username is not defined
// JavaScript is case-sensitive, so userName and username are different.

// Q2
// 1. Wrong spelling or capital letters: the variable is not found.
// 2. Missing brackets or quotes: SyntaxError, code does not run.
// 3. Using = instead of ===: assigns a value instead of comparing.
// 4. Wrong loop limits: skips elements or gives undefined.
// 5. Reassigning const: TypeError.
// 6. Using a variable before declaring it with let or const: ReferenceError.

// Q3
{
  let firstName = "Aarav";
  console.log(firstName);
}

// Q4
// Wrong version (prints 80, 90, undefined):
// for (let i = 1; i <= scores.length; i++) { console.log(scores[i]); }
// Correct version:
{
  let scores = [70, 80, 90];
  for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
  }
}

// Q5
// Broken version:
// let message = "Hello";
// console.log(mesage;
// Corrected version:
{
  let message = "Hello";
  console.log(message);
}

// ================= Section 10: Strategy & Best Practices =================

// Q1
// Read the full error message: type, description and line number.

// Q2
// 1. Read the error message: it tells what went wrong.
// 2. Go to the line number: it tells where to look.
// 3. Check values with console.log or debugger: it shows the real cause.
// 4. Fix one thing at a time: you know which change solved it.
// 5. Run and test again: confirms the fix and that nothing else broke.

// Q3
// Error: totalMarks is not defined, so declare it before using it.
{
  let totalMarks = 450;
  console.log(totalMarks);
}

// Q4
{
  function validateMarks(marks) {
    if (marks < 0 || marks > 100) {
      throw new Error("Marks must be between 0 and 100. You entered " + marks);
    }
    console.log("Valid marks:", marks);
  }
  try {
    validateMarks(120);
  } catch (error) {
    console.log(error.message);
  }
}

// Q5
{
  function verifyAge(age) {
    if (age < 16 || age > 60) {
      throw new Error("Invalid age: " + age + ". Age must be between 16 and 60.");
    }
    console.log("Valid age:", age);
  }
  try {
    verifyAge(12);
  } catch (error) {
    console.error(error.message);
  } finally {
    console.log("Process finished");
  }
}