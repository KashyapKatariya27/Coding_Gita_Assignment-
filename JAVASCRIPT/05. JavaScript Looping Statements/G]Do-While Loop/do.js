// Q1. Print Numbers in Reverse
let i = 10;

do {
    console.log(i);
    i--;
} while (i >= 1);


// Q2. Print Even Numbers
let num2 = 2;

do {
    console.log(num2);
    num2 += 2;
} while (num2 <= 20);


// Q3. Sum of Natural Numbers
let n = 5;
let num3 = 1;
let sum3 = 0;

do {
    sum3 += num3;
    num3++;
} while (num3 <= n);

console.log("Sum: " + sum3);


// Q4. Product of Digits
let num4 = 234;
let product = 1;

do {
    let digit = num4 % 10;
    product *= digit;
    num4 = Math.floor(num4 / 10);
} while (num4 > 0);

console.log("Product of digits: " + product);


// Q5. Find the First Digit
let num5 = 58372;

do {
    num5 = Math.floor(num5 / 10);
} while (num5 >= 10);

console.log("First digit: " + num5);


// Q6. Calculate a Power
let base = 3;
let exponent = 4;
let result = 1;
let count = 1;

if (exponent === 0) {
    result = 1;
} else {
    do {
        result *= base;
        count++;
    } while (count <= exponent);
}

console.log("Power: " + result);


// Q7. Multiples of 4 but Not 8
let num7 = 1;

do {
    if (num7 % 4 === 0 && num7 % 8 !== 0) {
        console.log(num7);
    }

    num7++;
} while (num7 <= 100);


// Q8. Check a Palindrome Number
let num8 = 1221;
let original8 = num8;
let reverse8 = 0;

do {
    let digit = num8 % 10;
    reverse8 = reverse8 * 10 + digit;
    num8 = Math.floor(num8 / 10);
} while (num8 > 0);

if (original8 === reverse8) {
    console.log("Palindrome number");
} else {
    console.log("Not a palindrome number");
}


// Q9. Find the GCD
let a = 48;
let b = 18;
let remainder;

do {
    remainder = a % b;
    a = b;
    b = remainder;
} while (b !== 0);

console.log("GCD: " + a);


// Q10. Convert Decimal to Binary
let decimal = 13;
let binary = "";

do {
    let remainder = decimal % 2;
    binary = remainder + binary;
    decimal = Math.floor(decimal / 2);
} while (decimal > 0);

console.log("Binary: " + binary);