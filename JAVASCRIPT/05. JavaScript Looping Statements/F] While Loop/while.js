// Q1. Print Numbers
let i = 1;

while (i <= 10) {
    console.log(i);
    i++;
}


// Q2. Sum of Natural Numbers
let num = 1;
let sum = 0;

while (num <= 10) {
    sum += num;
    num++;
}

console.log("Sum: " + sum);


// Q3. Multiplication Table
let table = 5;
let j = 1;

while (j <= 10) {
    console.log(table + " x " + j + " = " + (table * j));
    j++;
}


// Q4. Count the Digits
let number = 58372;
let count = 0;

while (number > 0) {
    number = Math.floor(number / 10);
    count++;
}

console.log("Total digits: " + count);


// Q5. Reverse a Number
let originalNumber = 12345;
let reverse = 0;

while (originalNumber > 0) {
    let digit = originalNumber % 10;
    reverse = reverse * 10 + digit;
    originalNumber = Math.floor(originalNumber / 10);
}

console.log("Reversed number: " + reverse);


// Q6. Sum of Digits
let num6 = 4729;
let sum6 = 0;

while (num6 > 0) {
    let digit = num6 % 10;
    sum6 += digit;
    num6 = Math.floor(num6 / 10);
}

console.log("Sum of digits: " + sum6);


// Q7. Numbers Divisible by 3 and 5 but Not 7
let num7 = 1;

while (num7 <= 100) {
    if (num7 % 3 === 0 && num7 % 5 === 0 && num7 % 7 !== 0) {
        console.log(num7);
    }

    num7++;
}


// Q8. Calculate Factorial
let num8 = 5;
let factorial = 1;

while (num8 > 0) {
    factorial *= num8;
    num8--;
}

console.log("Factorial: " + factorial);


// Q9. Check a Palindrome Number
let num9 = 121;
let original9 = num9;
let reverse9 = 0;

while (num9 > 0) {
    let digit = num9 % 10;
    reverse9 = reverse9 * 10 + digit;
    num9 = Math.floor(num9 / 10);
}

if (original9 === reverse9) {
    console.log("Palindrome number");
} else {
    console.log("Not a palindrome number");
}


// Q10. Convert Decimal to Binary
let decimal = 13;
let binary = "";

while (decimal > 0) {
    let remainder = decimal % 2;
    binary = remainder + binary;
    decimal = Math.floor(decimal / 2);
}

console.log("Binary: " + binary);