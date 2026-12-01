// Assignment: Array Methods in JavaScript
// Name: Kashyap Katariya

// ================= 1. push() =================
console.log("===== 1. push() =====");
// 1.
{
    let colors = ["Red", "Blue", "Green"];
    colors.push("Yellow", "Pink");
    console.log("1.1:", colors);
}
// 2.
{
    let nums = [];
    nums.push(5);
    nums.push(10);
    nums.push(15);
    console.log("1.2:", nums);
}
// 3.
{
    let items = ["Pen", "Book"];
    items.push("Eraser", "Scale");
    console.log("1.3:", items);
}
// 4. push() adds the new element(s) at the end of the array.
// 5. Yes, push() changes the original array because it adds the element directly into it.

// ================= 2. pop() =================
console.log("\n===== 2. pop() =====");
// 1.
{
    let nums = [11, 22, 33, 44, 55];
    let r1 = nums.pop();
    let r2 = nums.pop();
    console.log("2.1 Array:", nums, "Removed:", r1, r2);
}
// 2.
{
    let colors = ["Red", "Blue", "Green"];
    let removed = colors.pop();
    console.log("2.2 Array:", colors, "Removed:", removed);
}
// 3.
{
    let nums = [100, 200, 300, 400];
    let last = nums.pop();
    console.log("2.3 Variable:", last, "Array:", nums);
}
// 4. pop() returns the removed (last) element.
// 5. If the array is empty, pop() returns undefined and the array stays empty.

// ================= 3. unshift() =================
console.log("\n===== 3. unshift() =====");
// 1.
{
    let langs = ["CSS", "JavaScript"];
    langs.unshift("HTML");
    console.log("3.1:", langs);
}
// 2.
{
    let nums = [20, 30];
    nums.unshift(5, 10);
    console.log("3.2:", nums);
}
// 3.
{
    let cities = [];
    cities.unshift("Surat");
    cities.unshift("Rajkot");
    cities.unshift("Ahmedabad");
    console.log("3.3:", cities);
}
// 4. unshift() adds the new element(s) at the beginning of the array.
// 5. Yes, we can pass more than one value, like arr.unshift(1, 2), and all of them are added
//    at the start in the same order.

// ================= 4. shift() =================
console.log("\n===== 4. shift() =====");
// 1.
{
    let cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];
    let removed = cities.shift();
    console.log("4.1 Remaining:", cities, "Removed:", removed);
}
// 2.
{
    let nums = [10, 20, 30, 40];
    let a = nums.shift();
    let b = nums.shift();
    console.log("4.2 Array:", nums, "Removed:", a, b);
}
// 3.
{
    let fruits = ["Apple", "Banana", "Mango"];
    let first = fruits.shift();
    console.log("4.3 Variable:", first, "Array:", fruits);
}
// 4. shift() removes the first element, but pop() removes the last element.
// 5. shift() returns the removed (first) element.

// ================= 5. indexOf() =================
console.log("\n===== 5. indexOf() =====");
// 1.
{
    let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Papaya"];
    console.log("5.1 Mango:", fruits.indexOf("Mango"));
    console.log("5.1 Kiwi:", fruits.indexOf("Kiwi"));
}
// 2.
{
    let letters = ["A", "B", "C", "B", "D"];
    console.log("5.2 Index of B:", letters.indexOf("B"));
}
// 3.
{
    let students = ["Jenil", "Mahir", "Kashyap", "Arjun"];
    console.log("5.3 Index of Kashyap:", students.indexOf("Kashyap"));
}
// 4. It returns -1.
// 5. It returns the index of the first match (the first time the element appears).

// ================= 6. lastIndexOf() =================
console.log("\n===== 6. lastIndexOf() =====");
// 1.
{
    let arr = ["Pen", "Book", "Pen", "Scale", "Pen"];
    console.log("6.1 Last index of Pen:", arr.lastIndexOf("Pen"));
}
// 2.
{
    let arr = ["X", "Y", "Z", "Y", "X"];
    console.log("6.2 Last index of Y:", arr.lastIndexOf("Y"));
    console.log("6.2 Last index of X:", arr.lastIndexOf("X"));
}
// 3.
{
    let nums = [4, 8, 15, 8, 23];
    console.log("6.3 Last index of 8:", nums.lastIndexOf(8));
}
// 4. indexOf() gives the first match (searches from the start),
//    lastIndexOf() gives the last match (searches from the end).
// 5. When we want the position of the latest/last occurrence of a value in the array.

// ================= 7. includes() =================
console.log("\n===== 7. includes() =====");
// 1.
{
    let friends = ["Jenil", "Mahir", "Yashvi", "Arjun"];
    if (friends.includes("Mahir")) {
        console.log("7.1 Mahir is my friend (present in the array)");
    } else {
        console.log("7.1 Mahir is not in the array");
    }
}
// 2.
{
    let nums = [11, 22, 33, 44];
    console.log("7.2 includes 33:", nums.includes(33));
    console.log("7.2 includes 55:", nums.includes(55));
}
// 3.
{
    let subjects = ["Maths", "Science", "English", "Gujarati"];
    console.log("7.3 includes Science:", subjects.includes("Science"));
    console.log("7.3 includes History:", subjects.includes("History"));
}
// 4. It returns true or false (boolean).
// 5. Yes, it works for both numbers and strings. For strings it is case sensitive
//    ("apple" and "Apple" are different).

// ================= 8. reverse() =================
console.log("\n===== 8. reverse() =====");
// 1.
{
    let nums = [1, 2, 3, 4, 5];
    console.log("8.1 Before:", nums);
    nums.reverse();
    console.log("8.1 After:", nums);
}
// 2.
{
    let letters = ["A", "B", "C", "D"];
    letters.reverse();
    console.log("8.2:", letters);
}
// 3.
{
    let cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar"];
    cities.reverse();
    console.log("8.3:", cities);
}
// 4. It modifies the original array (it does not make a new one).
// 5. In-place means the same array is changed directly, no new array is created.

// ================= 9. sort() - Basic Version =================
console.log("\n===== 9. sort() =====");
// 1.
{
    let names = ["Yashvi", "Jenil", "Priyesha", "Mahir", "Arjun"];
    names.sort();
    console.log("9.1:", names);
}
// 2.
{
    let animals = ["Dog", "Cat", "Elephant", "Ant"];
    animals.sort();
    console.log("9.2:", animals);
}
// 3.
{
    let nums = [40, 100, 5, 25];
    nums.sort();
    console.log("9.3:", nums);
}
// 4. The basic sort() converts the numbers into strings and compares them like text
//    (dictionary order), so "100" comes before "25", "40" and "5". That is why the output
//    is [100, 25, 40, 5] and not the correct number order.
// 5. Yes, sort() changes the original array.

// ================= 10. join() =================
console.log("\n===== 10. join() =====");
// 1.
{
    let langs = ["Python", "Java", "C++", "JavaScript"];
    console.log("10.1:", langs.join(" | "));
}
// 2.
{
    let web = ["HTML", "CSS", "JavaScript"];
    console.log("10.2:", web.join(" - "));
}
// 3.
{
    let subjects = ["Maths", "Science", "English"];
    console.log("10.3:", subjects.join(" / "));
}
// 4. If no separator is passed, the elements are joined with a comma (,).
// 5. join() returns a string.

// ================= 11. concat() =================
console.log("\n===== 11. concat() =====");
// 1.
{
    let a = [1, 2, 3];
    let b = [4, 5, 6];
    let c = a.concat(b);
    console.log("11.1 New:", c, "Original a:", a, "Original b:", b);
}
// 2.
{
    let arr1 = [1, 2];
    let arr2 = [3, 4];
    console.log("11.2:", arr1.concat(arr2));
}
// 3.
{
    let x = [1, 2];
    let y = [3, 4];
    let z = [5, 6];
    console.log("11.3:", x.concat(y, z));
}
// 4. No, concat() does not change the original arrays, it returns a new array.
// 5. Yes, we can pass many arrays like a.concat(b, c, d).

// ================= 12. slice() =================
console.log("\n===== 12. slice() =====");
// 1. (end index is not included, so slice(2, 5) gives index 2, 3, 4.
//     To also get the element at index 5, we would use slice(2, 6) or slice(2).)
{
    let nums = [5, 10, 15, 20, 25, 30];
    console.log("12.1 slice(2, 5):", nums.slice(2, 5));
    console.log("12.1 slice(2, 6):", nums.slice(2, 6));
}
// 2.
{
    let nums = [10, 20, 30, 40, 50];
    let part = nums.slice(1, 4);
    console.log("12.2 New:", part, "Original:", nums);
}
// 3.
{
    let nums = [3, 6, 9, 12, 15, 18];
    console.log("12.3:", nums.slice(0, 3));
}
// 4. No, slice() does not modify the original array.
// 5. If the second argument is not given, it takes elements from the start index to the end of the array.

// ================= 13. splice() =================
console.log("\n===== 13. splice() =====");
// 1.
{
    let names = ["Jenil", "Mahir", "Arjun"];
    names.splice(1, 0, "Krishna");
    console.log("13.1:", names);
}
// 2.
{
    let nums = [10, 20, 30, 40, 50];
    nums.splice(1, 2, 99);
    console.log("13.2:", nums);
}
// 3.
{
    let nums = [100, 200, 300];
    nums.splice(1, 1, 250);
    console.log("13.3:", nums);
}
// 4. slice() only copies a part of the array and the original stays same.
//    splice() can add/remove/replace elements and it changes the original array.
// 5. Yes, splice() changes the original array.

// ================= 14. toString() =================
console.log("\n===== 14. toString() =====");
// 1.
{
    let movies = ["Inception", "Avatar", "Interstellar", "Joker"];
    console.log("14.1:", movies.toString());
}
// 2.
{
    let nums = [1, 2, 3, 4];
    console.log("14.2:", nums.toString());
}
// 3.
{
    let subjects = ["Maths", "Science", "English"];
    console.log("14.3:", subjects.toString());
}
// 4. toString() always joins with a comma, but join() lets us choose our own separator.
// 5. The default separator is a comma (,).

// ================= 15. fill() =================
console.log("\n===== 15. fill() =====");
// 1.
{
    let nums = [1, 2, 3, 4, 5, 6];
    nums.fill(10);
    console.log("15.1:", nums);
}
// 2.
{
    let nums = [1, 2, 3, 4, 5];
    nums.fill(0);
    console.log("15.2:", nums);
}
// 3.
{
    let arr = new Array(4);
    arr.fill("Hello");
    console.log("15.3:", arr);
}
// 4. Yes, fill() changes the original array.
// 5. Yes, using start and end index, like arr.fill(value, start, end).
{
    let nums = [1, 2, 3, 4, 5];
    nums.fill(0, 1, 3);
    console.log("15.5 Partial fill example:", nums);
}