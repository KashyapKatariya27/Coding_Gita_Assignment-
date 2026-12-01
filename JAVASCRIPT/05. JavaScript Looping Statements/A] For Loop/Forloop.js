// Q1. Counting Numbers
for (let i = 1; i <= 15; i++) {
    console.log(i);
}


// Q2. Even Numbers
for (let i = 2; i <= 40; i += 2) {
    console.log(i);
}


// Q3. Odd Numbers
for (let i = 1; i <= 35; i += 2) {
    console.log(i);
}


// Q4. Saving Money
let totalSavings = 0;

for (let i = 1; i <= 10; i++) {
    totalSavings += i * 10;
}

console.log("Total savings after 10 days: ₹" + totalSavings);


// Q5. Multiplication Table
for (let i = 1; i <= 10; i++) {
    console.log("12 x " + i + " = " + (12 * i));
}


// Q6. Daily Water Intake
let totalGlasses = 0;

for (let day = 1; day <= 7; day++) {
    totalGlasses += 3;
    console.log("Day " + day + ": " + totalGlasses + " glasses");
}


// Q7. Shopping Calculation
for (let i = 1; i <= 10; i++) {
    let cost = i * 15;

    if (i === 1) {
        console.log(i + " chocolate = ₹" + cost);
    } else {
        console.log(i + " chocolates = ₹" + cost);
    }
}


// Q8. Sum of Even Numbers
let sum = 0;

for (let i = 2; i <= 30; i += 2) {
    sum += i;
}

console.log("Sum of even numbers: " + sum);


// Q9. Weekly Exercise
for (let day = 1; day <= 7; day++) {
    let pushUps = day * 5;

    console.log("Day " + day + ": " + pushUps + " push-ups");
}


// Q10. Movie Tickets
for (let i = 1; i <= 8; i++) {
    let cost = i * 150;

    if (i === 1) {
        console.log(i + " person: ₹" + cost);
    } else {
        console.log(i + " people: ₹" + cost);
    }
}