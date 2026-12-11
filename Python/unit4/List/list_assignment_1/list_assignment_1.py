# Python Assignment: Lists

# Q1
print("\n--- Q1 ---")
student_details = ["Aarav", 18, "B.Tech", 1]
print("Student details:", student_details)
print("Data type:", type(student_details))
print("Number of elements:", len(student_details))

# Q2
print("\n--- Q2 ---")
languages = ["Python", "Java", "C", "C++", "JavaScript", "PHP"]
print("First element:", languages[0])
print("Third element:", languages[2])
print("Last element:", languages[-1])
print("Second-last element:", languages[-2])
print("Element at index -4:", languages[-4])

# Q3
print("\n--- Q3 ---")
cities = ["Delhi", "Mumbai", "Pune", "Jaipur", "Surat", "Kolkata"]
cities[1] = "Ahmedabad"
cities[-1] = "Chennai"
print("Updated cities:", cities)
# Strings are immutable: text[0] = "J" gives TypeError
text = "Python"
print("Original string:", text)

# Q4
print("\n--- Q4 ---")
numbers = [10, 20, 30, 40, 50, 60, 70, 80]
print("First four:", numbers[:4])
print("Index 2 to 5:", numbers[2:6])
print("Last three:", numbers[-3:])
print("Alternate elements:", numbers[::2])
print("Reverse:", numbers[::-1])

# Q5
print("\n--- Q5 ---")
numbers = [8, 12, 16, 20, 24]
print("Using for loop:")
for i in range(len(numbers)):
    print(f"Index {i}: {numbers[i]}")

print("\nUsing while loop:")
i = 0
while i < len(numbers):
    print(f"Index {i}: {numbers[i]}")
    i += 1

# Q6
print("\n--- Q6 ---")
marks = [78, 85, 92, 66, 89]
total = 0
for mark in marks:
    total += mark
print("Total marks:", total)
print("Average marks:", total / len(marks))

# Q7
print("\n--- Q7 ---")
digits = [1, 2, 3, 4, 5, 6]
reverse = ""
for digit in digits:
    reverse = str(digit) + reverse
print("Reverse number:", reverse)

# Q8
print("\n--- Q8 ---")
numbers = [1, 2, 3, 4, 5, 6, 7, 8]
result = ""
for num in numbers:
    if num % 2 == 0:
        result = str(num) + result
print("Even numbers in reverse order:", result)

# Q9
print("\n--- Q9 ---")
numbers = [10, -4, 0, 8, -2, 0, 5]
positive = 0
negative = 0
zero = 0
for num in numbers:
    if num > 0:
        positive += 1
    elif num < 0:
        negative += 1
    else:
        zero += 1
print("Positive numbers:", positive)
print("Negative numbers:", negative)
print("Zeros:", zero)

# Q10
print("\n--- Q10 ---")
numbers = [3, 8, 1, 6, 9, 4]
even = []
odd = []
for num in numbers:
    if num % 2 == 0:
        even = even + [num]
    else:
        odd = odd + [num]
print("Even list:", even)
print("Odd list:", odd)

# Q11
print("\n--- Q11 ---")
numbers = [14, 5, 29, -3, 18, 10]
largest = numbers[0]
smallest = numbers[0]
for num in numbers:
    if num > largest:
        largest = num
    if num < smallest:
        smallest = num
print("Largest:", largest)
print("Smallest:", smallest)

# Q12
print("\n--- Q12 ---")
first = [1, 2, 3, 2, 1]
second = [1, 2, 2, 3]
print("First list is a palindrome:", first == first[::-1])
print("Second list is a palindrome:", second == second[::-1])

# Q13
print("\n--- Q13 ---")
first = [10, 20, 30, 40]
second = [10, 20, 30, 40]
third = [10, 20, 40, 30]
print("first == second:", first == second)
print("first == third:", first == third)
print("second == third:", second == third)

# Q14
print("\n--- Q14 ---")
first = []
second = []
third = first
print("first == second:", first == second)
print("first is second:", first is second)
print("first == third:", first == third)
print("first is third:", first is third)
# == checks whether the values are the same.
# is checks whether both variables point to the same object in memory.

# Q15
print("\n--- Q15 ---")
numbers = [2, 4, 2, 5, 4, 6, 5, 7]
unique = []
for num in numbers:
    if num not in unique:
        unique = unique + [num]
print("Original list:", numbers)
print("List without duplicates:", unique)