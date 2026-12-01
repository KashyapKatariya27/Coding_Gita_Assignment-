// Q1. Count Hot Days
let temperatures = [28, 32, 25, 40, 18, 35];
let hotDays = 0;

for (let i = 0; i < temperatures.length; i++) {
    if (temperatures[i] > 30) {
        hotDays++;
    }
}

console.log("Hot days: " + hotDays);


// Q2. Sum of Digits
let number = 4729;
let sum = 0;

for (; number > 0; number = Math.floor(number / 10)) {
    sum += number % 10;
}

console.log("Sum of digits: " + sum);


// Q3. Divisible by 3 and 5, but not 7
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0 && i % 7 !== 0) {
        console.log(i);
    }
}


// Q4. Print Consonants
let str = "JavaScript";
let consonants = "";

for (let i = 0; i < str.length; i++) {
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

console.log("Consonants: " + consonants);


// Q5. Find Largest Number
let numbers = [12, 45, 23, 89, 34, 67];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}

console.log("Largest number: " + largest);


// Q6. Perfect Number
let num = 28;
let divisorSum = 0;

for (let i = 1; i < num; i++) {
    if (num % i === 0) {
        divisorSum += i;
    }
}

if (divisorSum === num) {
    console.log(num + " is a perfect number");
} else {
    console.log(num + " is not a perfect number");
}


// Q7. Print Series
let value = 1;

for (let i = 1; i <= 8; i++) {
    console.log(value);
    value *= 2;
}


// Q8. First 20 Fibonacci Numbers
let a = 0;
let b = 1;

for (let i = 1; i <= 20; i++) {
    console.log(a);

    let next = a + b;
    a = b;
    b = next;
}


// Q9. Average and Above Average
let scores = [45, 78, 90, 32, 56, 88];
let total = 0;

for (let i = 0; i < scores.length; i++) {
    total += scores[i];
}

let average = total / scores.length;
let aboveAverage = 0;

for (let i = 0; i < scores.length; i++) {
    if (scores[i] > average) {
        aboveAverage++;
    }
}

console.log("Average: " + average);
console.log("Students above average: " + aboveAverage);


// Q10. Decimal to Binary
let decimal = 25;
let binary = "";

if (decimal === 0) {
    binary = "0";
} else {
    for (; decimal > 0; decimal = Math.floor(decimal / 2)) {
        let remainder = decimal % 2;
        binary = remainder + binary;
    }
}

console.log("Binary: " + binary);