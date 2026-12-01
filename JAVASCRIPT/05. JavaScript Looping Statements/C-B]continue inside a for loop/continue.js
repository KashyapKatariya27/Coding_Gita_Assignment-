// Q1. Skip Numbers Divisible by 4
for (let i = 1; i <= 30; i++) {
    if (i % 4 === 0) {
        continue;
    }

    console.log(i);
}


// Q2. Sum of Positive Numbers
let numbers = [10, -5, 20, -8, 15, -3];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] <= 0) {
        continue;
    }

    sum += numbers[i];
}

console.log("Sum of positive numbers: " + sum);


// Q3. Print Characters Without Spaces
let str = "Hello World";

for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") {
        continue;
    }

    console.log(str[i]);
}


// Q4. Multiplication Table of 6
for (let i = 1; i <= 12; i++) {
    let product = 6 * i;

    if (product % 5 === 0) {
        continue;
    }

    console.log("6 x " + i + " = " + product);
}


// Q5. Eligible Voters
let ages = [12, 18, 25, 15, 30, 17, 22];

for (let i = 0; i < ages.length; i++) {
    if (ages[i] < 18) {
        continue;
    }

    console.log("Eligible age: " + ages[i]);
}