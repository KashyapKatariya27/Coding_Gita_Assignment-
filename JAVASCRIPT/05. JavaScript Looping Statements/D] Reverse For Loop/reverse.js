// Q1. Reverse Loop: Divisible by 3 but Not by 9
for (let i = 50; i >= 1; i--) {
    if (i % 3 === 0 && i % 9 !== 0) {
        console.log(i);
    }
}


// Q2. Product of Odd Digits
let number = 4729;
let product = 1;

for (; number > 0; number = Math.floor(number / 10)) {
    let digit = number % 10;

    if (digit % 2 !== 0) {
        product *= digit;
    }
}

console.log("Product of odd digits: " + product);


// Q3. Consonants in Reverse Order
let str = "Programming";
let consonants = "";

for (let i = str.length - 1; i >= 0; i--) {
    let ch = str[i].toLowerCase();

    if (
        ch !== "a" &&
        ch !== "e" &&
        ch !== "i" &&
        ch !== "o" &&
        ch !== "u"
    ) {
        consonants += str[i];
    }
}

console.log("Consonants in reverse: " + consonants);


// Q4. First 15 Fibonacci Numbers in Reverse Order
let a = 0;
let b = 1;
let fibonacci = [];

for (let i = 1; i <= 15; i++) {
    fibonacci[i - 1] = a;

    let next = a + b;
    a = b;
    b = next;
}

for (let i = 14; i >= 0; i--) {
    console.log(fibonacci[i]);
}


// Q5. Check Palindrome Number
let num = 121;
let original = num;
let reverse = 0;

for (; num > 0; num = Math.floor(num / 10)) {
    let digit = num % 10;
    reverse = reverse * 10 + digit;
}

if (original === reverse) {
    console.log(original + " is a palindrome");
} else {
    console.log(original + " is not a palindrome");
}


// Q6. Largest Number Less Than 50
let numbers = [12, 45, 7, 23, 56, 89, 34];
let largest = -1;

for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] < 50 && numbers[i] > largest) {
        largest = numbers[i];
    }
}

console.log("Largest number less than 50: " + largest);


// Q7. Count Days Colder Than 30°C
let temperatures = [32, 28, 41, 19, 35, 27, 38];
let coldDays = 0;

for (let i = temperatures.length - 1; i >= 0; i--) {
    if (temperatures[i] < 30) {
        coldDays++;
    }
}

console.log("Days colder than 30°C: " + coldDays);


// Q8. Decimal to Binary in Reverse Order
let decimal = 13;
let binary = "";

if (decimal === 0) {
    binary = "0";
} else {
    for (; decimal > 0; decimal = Math.floor(decimal / 2)) {
        let remainder = decimal % 2;
        binary += remainder;
    }
}

console.log("Binary in reverse order: " + binary);


// Q9. Reverse Loop + Break
let scores = [90, 85, 70, 95, 60, 88, 75];

for (let i = scores.length - 1; i >= 0; i--) {
    if (scores[i] > 80) {
        console.log("Score: " + scores[i]);
        console.log("Index: " + i);
        break;
    }
}


// Q10. Reverse Loop + Continue
for (let i = 40; i >= 1; i--) {
    let squareRoot = Math.sqrt(i);

    if (Number.isInteger(squareRoot)) {
        continue;
    }

    console.log(i);
}