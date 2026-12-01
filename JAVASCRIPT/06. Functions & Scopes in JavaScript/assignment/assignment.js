// ==========================================
// ASSIGNMENT: FUNCTIONS IN JAVASCRIPT
// ==========================================


// ==========================================
// SECTION 1: WHAT IS A FUNCTION?
// ==========================================

// Q1. Functions help us reuse code instead of writing it again and again.

function greet() {
    console.log("Welcome!");
}

greet();
greet();


// Q2. Four advantages of functions:
// 1. Code reusability
// 2. Less code repetition
// 3. Easy debugging
// 4. Better readability


// Q3. Welcome message at different places

function welcomeMessage() {
    console.log("Welcome!");
}

welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();
welcomeMessage();


// Q4. Without function

console.log("Hello!");
console.log("Hello!");

// With function

function sayHello() {
    console.log("Hello!");
}

sayHello();
sayHello();


// Q5. Real-life analogy:
// A washing machine takes clothes and detergent as input,
// performs washing, and gives clean clothes as output.


// Q6. Functions make debugging easier because we can
// check and fix errors inside a particular function.


// ==========================================
// SECTION 2: FUNCTION DECLARATION
// ==========================================

// Q1. displayCourse

function displayCourse() {
    return "JavaScript Fundamentals";
}

console.log(displayCourse());


// Q2. getStudentStatus

function getStudentStatus() {
    return "Active Learner";
}

let status = getStudentStatus();

console.log(status);


// Q3. Calling function before definition

displayMessage();

function displayMessage() {
    console.log("Function declaration works!");
}

// Explanation:
// Function declarations are hoisted in JavaScript,
// so they can be called before their definition.


// ==========================================
// SECTION 3: FUNCTION EXPRESSION
// ==========================================

// Q1. showMotto

let showMotto = function() {
    return "Code. Learn. Grow.";
};

console.log(showMotto());


// Q2. getSemester

let getSemester = function() {
    return 3;
};

console.log(getSemester());


// Q3. Calling function expression before definition

// showMessage(); // ReferenceError

let showMessage = function() {
    console.log("Hello!");
};

// Explanation:
// A let function expression cannot be called
// before it is initialized.


// ==========================================
// SECTION 4: FUNCTION CALLING
// ==========================================

// Q1. greetStudent

function greetStudent() {
    return "All the best for your coding journey!";
}

console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());
console.log(greetStudent());


// Q2. todayFocus

let todayFocus = function() {
    return "Focus on functions today";
};

let focus = todayFocus();

console.log(focus);


// Q3. Declaration and Expression

function declarationFunction() {
    return "Function Declaration";
}

let expressionFunction = function() {
    return "Function Expression";
};

console.log(declarationFunction());
console.log(declarationFunction());

console.log(expressionFunction());
console.log(expressionFunction());


// ==========================================
// SECTION 5: PARAMETERS VS ARGUMENTS
// ==========================================

// Q1. subtract

function subtract(a, b) {
    return a - b;
}

console.log(subtract(50, 18));


// Q2. greetUser

let greetUser = function(name) {
    return "Welcome, " + name + "!";
};

console.log(greetUser("Aarav"));


// Q3. calculateArea

function calculateArea(length, breadth) {
    return length * breadth;
}

console.log(calculateArea(12, 5));
console.log(calculateArea(8, 9));


// Q4. Parameters vs Arguments
// Parameters are variables in the function definition.
// Arguments are actual values passed during the function call.

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

// a and b are parameters.
// 10 and 20 are arguments.


// Q5. Function called without arguments
// Parameters get the value undefined.

function showName(name) {
    console.log(name);
}

showName();


// ==========================================
// SECTION 6: RETURN STATEMENT
// ==========================================

// Q1. squareOfNumber

function squareOfNumber(n) {
    return n * n;
}

console.log(squareOfNumber(9));


// Q2. isAdult

function isAdult(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(isAdult(17));
console.log(isAdult(20));


// Q3. getFullName

function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(getFullName("Rohit", "Sharma"));


// Q4. Without return, a function returns undefined.


// Q5. return sends a value back to the function caller.
// The returned value can be stored in a variable
// or used in another calculation.


// ==========================================
// SECTION 7: WHY USE FUNCTIONS?
// ==========================================

// Q1. getTotal

function getTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

console.log(getTotal(80, 75, 90));
console.log(getTotal(65, 70, 85));
console.log(getTotal(90, 88, 92));
console.log(getTotal(55, 60, 70));


// Q2. calculateSimpleInterest

function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

console.log(calculateSimpleInterest(10000, 5, 2));
console.log(calculateSimpleInterest(20000, 8, 3));


// Q3. Average without function

let total1 = 10 + 20 + 30;
let average1 = total1 / 3;

console.log("Student 1 Average: " + average1);

let total2 = 40 + 50 + 60;
let average2 = total2 / 3;

console.log("Student 2 Average: " + average2);


// Average with function

function findAverage(a, b, c) {
    return (a + b + c) / 3;
}

console.log(findAverage(10, 20, 30));
console.log(findAverage(40, 50, 60));


// Q4. Functions reduce repetition.
// Example: A billing system can use one calculateTotal()
// function for every customer.


// Q5. Three advantages:
// 1. Code reusability
// 2. Easy debugging
// 3. Better code organization


// ==========================================
// SECTION 8: FUNCTION SCOPE
// ==========================================

// Q1. Local variable

function showCity() {
    let city = "Ahmedabad";
    console.log(city);
}

showCity();

// console.log(city); // ReferenceError


// Q2. Global variable

let trainer = "CodingGita Mentor";

function displayTrainer() {
    console.log(trainer);
}

displayTrainer();

console.log(trainer);


// Q3. demoScope

function demoScope() {
    let value = 50;
    console.log(value);
}

demoScope();

// console.log(value); // ReferenceError


// Q4. Local variables cannot be accessed outside
// their function. This prevents naming conflicts
// and helps organize programs.


// Q5. If global and local variables have the same name,
// the function uses the local variable.


// ==========================================
// SECTION 9: COMBINING FUNCTION CONCEPTS
// ==========================================

// Q1. generateMessage

function generateMessage(name, score) {
    let result;

    if (score >= 40) {
        result = "Pass";
    } else {
        result = "Fail";
    }

    return name + " has scored " + score +
        " and the result is " + result;
}

console.log(generateMessage("Aarav", 65));


// Q2. billCalculator

function billCalculator(item1, item2, item3) {
    let total = item1 + item2 + item3;
    let discount;

    if (total >= 1000) {
        discount = "Discount Applied";
    } else {
        discount = "No Discount";
    }

    return "Total: " + total + ", " + discount;
}

console.log(billCalculator(400, 350, 300));
console.log(billCalculator(200, 300, 100));


// Q3. performanceReport

function performanceReport(student, m1, m2, m3) {
    let total = m1 + m2 + m3;
    let average = total / 3;
    let remark;

    if (average >= 80) {
        remark = "Excellent";
    } else {
        remark = "Keep Improving";
    }

    return "Name: " + student +
        ", Total: " + total +
        ", Average: " + average +
        ", Remark: " + remark;
}

console.log(performanceReport("Aarav", 90, 85, 95));


// Q4. Functions can perform calculation, decision-making,
// and message generation in one place.


// Q5. Parameters provide input, return gives the result,
// and conditions help make decisions.


// ==========================================
// SECTION 10: NESTED FUNCTIONS
// ==========================================

// Q1. mainTask and helperTask

function mainTask() {
    function helperTask() {
        return "Task completed successfully";
    }

    return helperTask();
}

console.log(mainTask());


// Q2. calculateFinal

function calculateFinal(m1, m2) {
    function getTotal() {
        return m1 + m2;
    }

    return "Final marks = " + getTotal();
}

console.log(calculateFinal(40, 50));


// Q3. studentStatus

function studentStatus(name, marks) {
    function getGrade() {
        if (marks >= 80) {
            return "A";
        } else if (marks >= 60) {
            return "B";
        } else {
            return "C";
        }
    }

    return name + " has grade " + getGrade();
}

console.log(studentStatus("Aarav", 85));


// Q4. Nested functions help organize related tasks.
// They are useful when a helper function is needed
// only inside another function.


// Q5. Inner functions can access outer function variables.
// Outer functions cannot directly access variables
// declared inside inner functions.