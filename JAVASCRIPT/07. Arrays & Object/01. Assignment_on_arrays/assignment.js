// Assignment: Arrays in JavaScript
// Name: Kashyap Katariya

// ================= 1. What Is an Array? =================
// 1. An array is a special variable that can store multiple values in a single variable, in an ordered list.
// 2. Index
// 3. 0
// 4. 30
// 5. 3

// ================= 2. Creating Arrays =================
// 1. Array literal (square brackets []) and the Array constructor (new Array())
// 2. Array literal [] is recommended
// 3.
var students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
// 4.
var marksArr = new Array(85, 90, 78);
// 5. new

// ================= 3. Accessing Values in an Array =================
// 1. The index inside square brackets, like arr[0]
// 2. Jenil
// 3. Priyesha
// 4. undefined
// 5. console.log(colors[0]);

// ================= 4. Updating Values =================
// 1. By assigning a new value to its index: arr[index] = newValue;
// 2. marks[1] = 95;
// 3. [80, 95, 90]
// 4. False
// 5. Yes. If we assign a value to a much higher index, the value is stored there,
//    the array length increases, and the skipped places stay empty (empty slots).
{
    let marks = [80, 75, 90];
    marks[1] = 95;
    console.log("Updated marks:", marks);
}

// ================= 5. Array Length =================
// 1. length
// 2. 4
// 3. 0
// 4. It tells how many items are in the array, so we can use it in loops
//    without hard-coding the size, and also to find the last index (length - 1).
// 5. It is a property, no parentheses needed.

// ================= 6. Looping Through Arrays =================
// 1. for loop and while loop
// 2. i < students.length
// 3. After the array access statement (at the end of the loop body)
// 4.
{
    let students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
    console.log("6.4 for loop:");
    for (let i = 0; i < students.length; i++) {
        console.log(students[i]);
    }
}
// 5. The loop runs one extra time with i = students.length, which is outside the array,
//    so it prints undefined at the end.
// 6.
{
    let subject = ["Maths", "Science", "English"];
    console.log("6.6 for...of loop:");
    for (const s of subject) {
        console.log(s);
    }
}
// 7. It is shorter and cleaner, no need of index or length, and there is less chance of mistakes.
// 8. The code as written has mistakes (missing bracket and indexOf is not called on the array).
//    The correct version is colors.indexOf(color) and the output would be:
//    Red 0
//    Blue 1
//    Green 2
{
    const colors = ["Red", "Blue", "Green"];
    console.log("6.8:");
    for (const color of colors) {
        console.log(color, colors.indexOf(color));
    }
}

// ================= 7. Adding Elements to Arrays =================
// 1. push()
// 2. unshift()
// 3. nums.push(4);  Output: [1, 2, 3, 4]
// 4. nums.unshift(0);  Final array: [0, 1, 2, 3, 4]
// 5. True
{
    let nums = [1, 2, 3];
    nums.push(4);
    console.log("After push:", nums);
    nums.unshift(0);
    console.log("After unshift:", nums);
}

// ================= 8. Removing Elements =================
// 1. pop()
// 2. shift()
// 3. pop() removes the last element (500). Array: [100, 200, 300, 400]
// 4. shift() removes the first element (100). Remaining array: [200, 300, 400]
// 5. They do both: they modify the array and return the removed element.
{
    let nums = [100, 200, 300, 400, 500];
    console.log("Popped:", nums.pop(), nums);
    console.log("Shifted:", nums.shift(), nums);
}

// ================= 9. Searching in Arrays =================
// 1. The index of the first match
// 2. -1
// 3. 1
// 4. -1
// 5. students.indexOf("Priyesha");
{
    const names = ["Jenil", "Mahir", "Arjun"];
    console.log("indexOf Mahir:", names.indexOf("Mahir"));
    console.log("indexOf Krishna:", names.indexOf("Krishna"));
}

// ================= 10. Array with Different Data Types =================
// 1. Yes
// 2.
const data = [100, "Hello", true, null];
// 3. Using the typeof operator on each element, e.g. typeof data[0]
// 4. number
// 5. boolean
console.log("typeof data[0]:", typeof data[0]);
console.log("typeof data[2]:", typeof data[2]);

// ================= 11. Array of Arrays (Matrix) =================
// 1.
{
    const matrix4x2 = [
        [1, 2],
        [3, 4],
        [5, 6],
        [7, 8]
    ];
    console.log("11.1 Second column:");
    for (let i = 0; i < matrix4x2.length; i++) {
        console.log(matrix4x2[i][1]);
    }
}
// 2.
{
    const marks = [
        [85, 90, 78],
        [70, 75, 80],
        [88, 82, 95],
        [60, 65, 70]
    ];
    console.log("11.2 Third student marks:", marks[2]);
}
// 3.
{
    const matrix3x4 = [
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]
    ];
    let count = 0;
    for (let i = 0; i < matrix3x4.length; i++) {
        for (let j = 0; j < matrix3x4[i].length; j++) {
            count++;
        }
    }
    console.log("11.3 Total elements:", count);
}
// 4.
{
    const m = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    m[1][1] = 0;
    console.log("11.4 Updated matrix:", m);
}
// 5.
{
    const m = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    console.log("11.5 First row last column:", m[0][2]);
}

// ================= 12. Real-World Example =================
// 1. marks[i] is the array of marks of one student (one row of the 2D array).
// 2. So the loop works for any number of students. If students are added or removed,
//    the code still works without changing it.
// 3. studentMarks[2] will be undefined, so total becomes NaN (number + undefined),
//    and the average will also be NaN.

// ================= 13. Common Mistakes =================
// 1. undefined (index 3 does not exist)
// 3. It is not recommended because it is confusing and easy to make mistakes.
//    The proper way to add an element at the end is arr.push(10).
// 4. To put 40 in place of 30 we should use the last index:
{
    let arr = [10, 20, 30];
    arr[arr.length - 1] = 40;
    console.log("13.4:", arr);
}
// 5. A sparse array is an array that has empty slots (missing indexes).
//    Example: let a = [1, 2, 3]; a[10] = 5;  (indexes 3 to 9 become empty)
// 6. False (it just returns undefined)
// 7. In an array the values are stored with number indexes in an order (0, 1, 2...),
//    but in an object the values are stored with names (keys).

// ================= 14. Practice Exercises =================
// 1.
{
    const numbers = [12, 7, 18, 25, 4, 9, 30];
    console.log("14.1 Even numbers:");
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            console.log(numbers[i]);
        }
    }
}
// 2.
{
    const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
    console.log("14.2 Reverse cities:");
    for (let i = cities.length - 1; i >= 0; i--) {
        console.log(cities[i]);
    }
}
// 3.
{
    const scores = [12, 45, 7, 89, 23];
    let largest = scores[0];
    let second = -Infinity;
    for (let i = 1; i < scores.length; i++) {
        if (scores[i] > largest) {
            second = largest;
            largest = scores[i];
        } else if (scores[i] > second) {
            second = scores[i];
        }
    }
    console.log("14.3 Second largest:", second);
}
// 4.
{
    const colors = ["Red", "Blue", "Green", "Yellow"];
    colors.push("Purple");
    colors.unshift("Black");
    console.log("14.4 Final colors:", colors);
}
// 5.
{
    const matrix = [
        [10, 20, 30],
        [40, 50, 60]
    ];
    let sum = 0;
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            sum += matrix[i][j];
        }
    }
    console.log("14.5 Sum of all elements:", sum);
}
// 6.
{
    const marks = [45, 67, 89, 32, 76, 91, 54];
    let count = 0;
    for (let i = 0; i < marks.length; i++) {
        if (marks[i] > 50) {
            count++;
        }
    }
    console.log("14.6 Numbers greater than 50:", count);
}
// 7.
{
    const matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];
    console.log("14.7 Main diagonal:");
    for (let i = 0; i < matrix.length; i++) {
        console.log(matrix[i][i]);
    }
}

// ================= 15. Multiple Choice Questions =================
// Q1. d) 20
// Q2. c) arr.unshift(5)
// Q3. c) -1
// Q4. c) Arrays can store mixed data types
// Q5. b) [1, 2, 4]
// Q6. d) 60
// Q7. b) string

// ================= 16-A Shopping Cart Calculator =================
console.log("\n===== Shopping Cart =====");
{
    const cart = [
        ["Laptop", 45000, 1],
        ["Mouse", 800, 2],
        ["Keyboard", 1500, 1],
        ["Headphones", 2500, 1]
    ];
    let grandTotal = 0;
    for (let i = 0; i < cart.length; i++) {
        let itemTotal = cart[i][1] * cart[i][2];
        console.log("Product: " + cart[i][0]);
        console.log("Price: " + cart[i][1]);
        console.log("Quantity: " + cart[i][2]);
        console.log("Item Total: " + itemTotal);
        console.log("");
        grandTotal += itemTotal;
    }
    console.log("Grand Total: " + grandTotal);
    // Bonus
    if (grandTotal > 50000) {
        let discount = grandTotal * 0.10;
        console.log("Discount (10%): " + discount);
        console.log("Final Payable Amount: " + (grandTotal - discount));
    } else {
        console.log("Final Payable Amount: " + grandTotal);
    }
}

// ================= 16-B Classroom Attendance Tracker =================
console.log("\n===== Attendance Tracker =====");
{
    const attendance = [
        ["Jenil", ["P", "P", "A", "P", "P"]],
        ["Mahir", ["P", "A", "P", "P", "A"]],
        ["Yashvi", ["P", "P", "P", "P", "P"]],
        ["Arjun", ["A", "A", "P", "P", "A"]]
    ];
    let bestName = "";
    let bestPercent = -1;
    for (let i = 0; i < attendance.length; i++) {
        let name = attendance[i][0];
        let days = attendance[i][1];
        let present = 0;
        let absent = 0;
        for (let j = 0; j < days.length; j++) {
            if (days[j] === "P") {
                present++;
            } else {
                absent++;
            }
        }
        let percent = (present / days.length) * 100;
        let status = percent >= 75 ? "Good" : "Low Attendance";
        console.log("Name: " + name);
        console.log("Present: " + present);
        console.log("Absent: " + absent);
        console.log("Attendance: " + percent + "%");
        console.log("Status: " + status);
        console.log("");
        if (percent > bestPercent) {
            bestPercent = percent;
            bestName = name;
        }
    }
    // Bonus
    console.log("Highest attendance: " + bestName);
}

// ================= 16-C Movie Rating Analyzer =================
console.log("\n===== Movie Rating Analyzer =====");
{
    const movies = [
        ["Inception", [9, 8, 9, 10, 8]],
        ["Avatar", [7, 8, 7, 6, 8]],
        ["Interstellar", [10, 9, 9, 10, 9]],
        ["Joker", [8, 7, 8, 9, 8]]
    ];
    let bestMovie = "";
    let bestAvg = -1;
    for (let i = 0; i < movies.length; i++) {
        let title = movies[i][0];
        let ratings = movies[i][1];
        let sum = 0;
        for (let j = 0; j < ratings.length; j++) {
            sum += ratings[j];
        }
        let avg = sum / ratings.length;
        let verdict;
        if (avg >= 9) {
            verdict = "Excellent";
        } else if (avg >= 7) {
            verdict = "Good";
        } else {
            verdict = "Average";
        }
        console.log("Movie: " + title);
        console.log("Ratings: " + ratings.join(" "));
        console.log("Average Rating: " + avg);
        console.log("Verdict: " + verdict);
        console.log("");
        if (avg > bestAvg) {
            bestAvg = avg;
            bestMovie = title;
        }
    }
    // Bonus
    console.log("Highest rated movie: " + bestMovie + " (" + bestAvg + ")");
}

// ================= 16-D Temperature of the Week =================
console.log("\n===== Temperature of the Week =====");
{
    const temperatures = [
        ["Monday", 32],
        ["Tuesday", 35],
        ["Wednesday", 30],
        ["Thursday", 28],
        ["Friday", 33],
        ["Saturday", 36],
        ["Sunday", 31]
    ];
    let highest = temperatures[0];
    let lowest = temperatures[0];
    let total = 0;
    for (let i = 0; i < temperatures.length; i++) {
        console.log(temperatures[i][0] + ": " + temperatures[i][1] + "°C");
        total += temperatures[i][1];
        if (temperatures[i][1] > highest[1]) {
            highest = temperatures[i];
        }
        if (temperatures[i][1] < lowest[1]) {
            lowest = temperatures[i];
        }
    }
    console.log("");
    console.log("Highest temperature: " + highest[1] + "°C on " + highest[0]);
    console.log("Lowest temperature: " + lowest[1] + "°C on " + lowest[0]);
    console.log("Average temperature: " + (total / temperatures.length).toFixed(2) + "°C");
    console.log("");
    for (let i = 0; i < temperatures.length; i++) {
        if (temperatures[i][1] >= 35) {
            console.log("Heat Alert on " + temperatures[i][0]);
        }
    }
}