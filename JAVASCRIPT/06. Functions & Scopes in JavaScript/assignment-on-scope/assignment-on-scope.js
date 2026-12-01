// JavaScript Assignment: Scope and Hoisting
// Name: Kashyap Katariya

// ================= Section 1: What Is Scope? =================

// Q1
// Global variable: city
// Variable inside function: country
// Yes, both can be used inside display() (function can see its own and global variables)
// Output: Surat
//         India

// Q2
// Output: 550
//         500

// Q3
// college -> global
// name    -> function scoped (inside student)
// age     -> function scoped (inside student)
// subject -> function scoped (inside teacher)

// Q4
// Error: ReferenceError: number is not defined
// Because number is declared inside first(), so it only works inside first().
// second() cannot see it.

// Q5
var globalName = "Global Variable";
function scopeDemo() {
    var localName = "Local Variable";
    console.log(globalName);
    console.log(localName);
}
console.log("Q5:");
scopeDemo();
console.log(globalName);


// ================= Section 2: Global Scope =================

// Q6
// Output: I like Cricket
//         Cricket

// Q7
// Output: English
//         Gujarati
//         Gujarati
// Reason: changeLanguage() changes the global variable (no var used),
// so after calling it the value becomes "Gujarati".

// Q8
// No error. Output: 75
// Reason: displayMarks() is called after marks = 75 is assigned,
// so the global variable already has the value.

// Q9
// Output: Favorite color: Red
//         Red
// Then console.log(message) gives ReferenceError: message is not defined
// Because message is a local variable of showColor().

// Q10
var school = "Sunrise School";
function showSchool() {
    console.log(school);
}
function updateSchool() {
    school = "Green Valley School";
}
console.log("Q10:");
showSchool();
updateSchool();
showSchool();
console.log(school);


// ================= Section 3: Function Scope =================

// Q11
// Output: 300
// Then console.log(first) gives ReferenceError: first is not defined
// Because first is a local variable inside calculateTotal().

// Q12
// ReferenceError: salary is not defined
// salary is declared inside employee() so it can't be used outside.

// Q13
// Output: 25
//         15
// The variable inside the function is a different variable (local),
// so the global number does not change.

// Q14
// Output: 50
//         50
// Yes, a new local variable is created every time the function is called
// (result starts from 40 each time).
// No, the local variable is not accessible after the function finishes.

// Q15
function calculateArea() {
    var length = 8;
    var width = 4;
    console.log("Area:", length * width);
}
console.log("Q15:");
calculateArea();


// ================= Section 4: No Block Scope with var =================

// Q16
// Output: Success
// var does not have block scope. It only has function scope,
// so the if block does not make a new scope.

// Q17
// Output: 2
// var inside the if block is the same variable as the outside one,
// so the value gets changed to 2.

// Q18
// Output: End
// No, a standalone block does not create a separate scope for var.

// Q19
// Output: undefined
// No, the false condition does not stop hoisting. The var declaration is
// hoisted, but the assignment (100) never runs, so the value is undefined.

// Q20
if (true) {
    let secret = "Hidden";
}
// console.log(secret); // this would give ReferenceError
// let has block scope, so secret only exists inside the if block.

// Q21
// Output: 2
//         4
//         6
//         Final: 8
// number is declared with var, so it belongs to the whole function/global scope,
// not just the loop. After the loop ends the value is 8.

// Q22
// Output: 1
//         2
//         3
//         Count: 4
// The var count inside the loop is the same variable, so the original value 10
// is overwritten.

// Q23
// Output: 5
//         4
//         3
//         After loop: 2
// Yes, i is accessible after the loop because var is not block scoped.

// Q24
// Output: Item: 1
//         Item: 2
//         Item: 3
//         Last item: 4
// No error. item contains 4.

// Q25
for (let step = 1; step <= 4; step++) {
    console.log(step);
}
// console.log(step); // ReferenceError: step is not defined
// With let, step only exists inside the loop. With var it was available outside too.


// ================= Section 5/6: Function Scope Inside Loops =================

// Q26
// Output: 10
//         20
//         30
//         Final: 4
// number is function scoped, so it can be used after the loop inside the function,
// but not outside the function.

// Q27
// Inside function: 60, 70, 80, then 90 (console.log(marks) after loop) -> no error
// console.log(marks) outside the function -> ReferenceError: marks is not defined

// Q28
// Output: 5
//         6
//         7
//         Final value: 8
// The loop runs 3 times.

// Q29
// console.log(i) gives ReferenceError: i is not defined
// because i is inside calculate() and it is called before calculate().
// Even if we call calculate() first, i is still local so the error will come.

// Q30
function printNumbers() {
    for (var n = 1; n <= 5; n++) {
        console.log(n);
    }
    console.log("After loop:", n);
}
console.log("Q30:");
printNumbers();
try {
    console.log(n);
} catch (e) {
    console.log("Error:", e.message);
}
// Expected error: ReferenceError: n is not defined (n is local to printNumbers)


// ================= Section 7: Hoisting with var =================

// Q31
// Output: undefined
//         90
// var is hoisted to the top and gets the value undefined, so no ReferenceError.

// Q32
// Output: undefined
//         20
// The local var a is hoisted inside test(), so it hides the global a.
// At that point the local a is undefined.

// Q33
// Output: undefined   (first)
//         undefined   (second)
//         100
//         200
// The first two lines give undefined because only the declaration is hoisted,
// not the value.

// Q34
// Output: undefined
//         50
// How hoisting treats it:
// function calculate() {
//     var total;
//     console.log(total);
//     total = 50;
//     console.log(total);
// }

// Q35
// First console.log inside function prints: undefined
// Last console.log prints: 100
// The local price is hoisted to the top of showPrice(), so it hides the global price
// and is undefined until 500 is assigned.


// ================= Section 8: Function Declaration Hoisting =================

// Q36
// Output: Hello from CodingGita
// Function declarations are fully hoisted (name and body), so we can call them before.

// Q37
// Output: Function is hoisted completely
// A var variable only hoists the name (value is undefined),
// but a function declaration hoists the whole function.

// Q38
// TypeError: greet is not a function
// greet is a var, so it is hoisted as undefined. The function is only
// assigned when that line runs, so calling it before gives an error.

// Q39
// Output: function
//         I am hoisted

// Q40
console.log("Q40:");
showMessage();
var topic = "Hoisting";
function showMessage() {
    console.log("Learning " + topic);
}
// topic is undefined at the time of calling, but the function itself works
// because the whole function is hoisted.
// (If we want to see the value, set topic before calling.)
topic = "Hoisting is fun";
showMessage();


// ================= Section 9: Scope Chain =================

// Q41
// Output: 2025
//         CSE
//         CodingGita
// JS first looks in batch(), then department(), then global scope.

// Q42
// Output: I am global
//         I am outer
// Then ReferenceError: innerVar is not defined
// innerVar is not declared anywhere in the scope chain.

// Q43
// Inside deep(), a, b and c are all accessible. Output: 1 2 3
// (a from global, b from level1, c from level2)

// Q44
// Output: first
//         global
// Inside second(), x is found in first() first (closest scope).
// Outside, only the global x is visible.

// Q45
var outerLevel = "I am outer / global";
function levelOne() {
    var middleLevel = "I am middle";
    function levelTwo() {
        var innerLevel = "I am inner";
        console.log(innerLevel);
        console.log(middleLevel);
        console.log(outerLevel);
    }
    levelTwo();
}
console.log("Q45:");
levelOne();


// ================= Section 10: Variable Shadowing =================

// Q46
// Output: 90
//         50
// Shadowing means the local variable has the same name as the global one,
// so inside the function the local one is used and the global one is hidden.

// Q47
// Output: Local Name
//         Global Name
// No, the local variable is a different variable, so it does not change the global one.

// Q48
// Output: 20
//         20
// There is no var inside the function, so it changes the global variable.
// In the earlier questions var created a new local variable.

// Q49
// Output: Inside: Red
//         Outside: Blue

// Q50
var marks = 70;
function showMarks() {
    var marks = 95;
    console.log("Inside function:", marks);
}
console.log("Q50:");
showMarks();
console.log("Outside function:", marks);


// ================= Section 11: Nested Functions =================

// Q51
// Output: Jenil
//         Kartik Sir
// No, we cannot access teacher or student outside outer().
// teacher is only inside outer() and student is only inside inner().

// Q52
// Output: Parent
//         Child
//         Grandchild
// grandchild can access a, b and c. child can access a and b.
// parent can access only a.

// Q53
// Error: ReferenceError: inner is not defined
// inner() is called outside, but it is declared inside outer().
// Also outer() never calls inner(), so even calling outer() prints nothing.

// Q54
// Output: Hello students
// The inner function remembers the variables of the function where it was created
// (closure), so greeting is still available even after createMessage() has finished.

// Q55
function studentInfo() {
    var name = "Kashyap";
    var course = "B.Tech CSE (AI)";
    function display() {
        console.log("Name:", name);
        console.log("Course:", course);
    }
    display();
}
console.log("Q55:");
studentInfo();


// ================= Section 12: Common Errors with var =================

// Q56
// Without var, x becomes a global variable (accidental global).
// Output: 100
// Side effect: the variable is created outside the function even though
// we wanted it only inside.

// Q57
// Output: 20
// Beginners think the if block makes a new scope, but var only has function scope.

// Q58
// Output: undefined
// No ReferenceError because var is hoisted and set to undefined before the code runs.

// Q59
// Output: 20
// Yes, var allows redeclaration. It can be confusing because we may
// overwrite an old variable by mistake without any error.

// Q60
function calculate() {
    var total = 0;
    for (var i = 1; i <= 5; i++) {
        total = total + i;
    }
    console.log(total);
}
console.log("Q60:");
calculate();
// console.log(total); // now gives ReferenceError, total is local to calculate()