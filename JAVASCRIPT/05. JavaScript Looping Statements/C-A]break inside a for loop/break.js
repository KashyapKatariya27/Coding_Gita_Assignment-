// Q1. Search First Occurrence of 7
let numbers = [2, 4, 6, 7, 9, 7, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 7) {
        console.log("7 found at index: " + i);
        break;
    }
}


// Q2. Password Checker
let correctPassword = "12345";
let accessGranted = false;

for (let i = 1; i <= 5; i++) {
    let password = prompt("Enter your password:");

    if (password === correctPassword) {
        console.log("Access granted");
        accessGranted = true;
        break;
    }
}

if (accessGranted === false) {
    console.log("Account locked");
}


// Q3. Sum Until Exceeds 100
let sum = 0;

for (let i = 1; ; i++) {
    sum += i;

    if (sum > 100) {
        console.log("Last number added: " + i);
        break;
    }
}


// Q4. Find First Name Starting with S
let names = ["Rahul", "Amit", "Kashyap", "Sahil", "Suresh"];

for (let i = 0; i < names.length; i++) {
    if (names[i][0] === "S") {
        console.log("Name found: " + names[i]);
        break;
    }
}


// Q5. Perfect Square Greater Than 20
for (let i = 1; i <= 50; i++) {
    console.log(i);

    let squareRoot = Math.sqrt(i);

    if (i > 20 && Number.isInteger(squareRoot)) {
        console.log("Perfect square found: " + i);
        break;
    }
}