// Q1. Consecutive Number Triangle
let num1 = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += num1 + " ";
        num1++;
    }

    console.log(row);
}


// Q2. Repeated Row Number Triangle
for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += i + " ";
    }

    console.log(row);
}


// Q3. Consecutive Number Triangle
let num3 = 1;

for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += num3 + " ";
        num3++;
    }

    console.log(row);
}


// Q4. Hollow Square Star Pattern
for (let i = 1; i <= 4; i++) {
    let row = "";

    for (let j = 1; j <= 4; j++) {
        if (i === 1 || i === 4 || j === 1 || j === 4) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// Q5. Alternating # and $ Triangle
for (let i = 1; i <= 6; i++) {
    let row = "";
    let symbol = i % 2 === 1 ? "#" : "$";

    for (let j = 1; j <= i; j++) {
        row += symbol + " ";
    }

    console.log(row);
}


// Q6. Alphabet Triangle
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += String.fromCharCode(64 + j) + " ";
    }

    console.log(row);
}


// Q7. Hollow Right Triangle
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (j === 1 || j === i || i === 5) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// Q8. Reverse Right-Angle Star Pattern
for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "*";
    }

    console.log(row);
}


// Q9. Reverse Repeated Row Number
for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += i + " ";
    }

    console.log(row);
}


// Q10. Reverse Number Pattern
for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }

    console.log(row);
}


// Q11. Reverse Consecutive Number Pattern
let num11 = 15;

for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row += num11 + " ";
        num11--;
    }

    console.log(row);
}


// Q12. Reverse Hollow Right-Angle Star Pattern
for (let i = 5; i >= 1; i--) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        if (i === 5 || j === 1 || j === i) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// Q13. 5x5 Star Square Without Main Diagonal
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 5; j++) {
        if (i !== j) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}


// Q14. Multiplication Tables 1 to 5 (Even Products Only)
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 10; j++) {
        let product = i * j;

        if (product % 2 === 0) {
            row += product + " ";
        }
    }

    console.log(row);
}


// Q15. Symmetric Number Palindrome Pyramid
for (let i = 1; i <= 3; i++) {
    let row = "";

    for (let space = 1; space <= 3 - i; space++) {
        row += "  ";
    }

    for (let j = 1; j <= i; j++) {
        row += j + " ";
    }

    for (let j = i - 1; j >= 1; j--) {
        row += j + " ";
    }

    console.log(row);
}