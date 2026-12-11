# Python Lists Assignment - 50 Questions

# ===== Section A: Output Answers =====

# Q1
# True
# False
# True
# False

# Q2
# True
# False
# True
# False

# Q3
# GoodMorning
# Good Morning

# Q4
# [1, 2, 3, 4]
# [1, 2]
# [3, 4]

# Q5
# [10, 20, 30]
# 3

# Q6
# ['Aarav', 18, True, 75.5]
# <class 'int'>
# <class 'bool'>

# Q7
# 10
# 11

# Q8
# [1, 2, 3, 4]
# [1, 2, 3, 4]
# True

# Q9
# [5, 10, 15, 20]
# [5, 10, 15, 20]
# True

# Q10
# [1, 2, 3]
# [1, 2, 3, 4]
# False
# False

# Q11
# True
# False
# False

# Q12
# [5, 10, 20, 30, 40]

# Q13
# [0, 1, 2]
# 2

# Q14
# [1, 2, 3, 4]
# [3, 4]

# Q15
# [1, 2, [3, 4]]
# 3
# [3, 4]

# Q16
# [10, 20, 30]
# 40

# Q17
# [10, 30, 40, 50]
# 20

# Q18
# [1, 2, 3, 2, 4]
# 2

# Q19
# [10, 30, 40, 50]

# Q20
# [10, 50, 60]

# Q21
# []
# 0

# Q22
# 1
# 4

# Q23
# 3
# 2
# 0

# Q24
# [5, 10, 10, 13, 20, 34]
# ['apple', 'ball', 'cat']

# Q25
# [1, 2, 5, 8]
# [8, 5, 2, 1]
# [1, 8, 2, 5]


# ===== Section B: Programs =====

# Q26
print("\n--- Q26 ---")
word = input("Enter a word: ")
char = input("Enter a character: ")
if char in word:
    print(f"{char} is present in {word}.")
else:
    print(f"{char} is not present in {word}.")

# Q27
print("\n--- Q27 ---")
numbers = [12, 25, 38, 45, 50, 63]
num = int(input("Enter a number: "))
if num in numbers:
    print(f"{num} is present in the list.")
else:
    print(f"{num} is not present in the list.")

# Q28
print("\n--- Q28 ---")
first_name = input("Enter first name: ")
last_name = input("Enter last name: ")
print("Full name: " + first_name + " " + last_name)

# Q29
print("\n--- Q29 ---")
first = [10, 20, 30]
second = [40, 50, 60]
third = first + second
print("First list:", first)
print("Second list:", second)
print("Combined list:", third)

# Q30
print("\n--- Q30 ---")
n = int(input("How many numbers do you want to enter? "))
numbers = []
for i in range(1, n + 1):
    numbers.append(int(input(f"Enter {i}-number: ")))
print("Final list:", numbers)
print("Total elements:", len(numbers))

# Q31
print("\n--- Q31 ---")
n = int(input("How many students? "))
students = []
for i in range(1, n + 1):
    students.append(input(f"Enter student {i} name: "))
print("Student names:", students)

# Q32
print("\n--- Q32 ---")
n = int(input("How many numbers? "))
numbers = []
for i in range(1, n + 1):
    numbers.append(int(input(f"Enter number {i}: ")))
even = []
for num in numbers:
    if num % 2 == 0:
        even.append(num)
print("Original list:", numbers)
print("Even numbers:", even)

# Q33
print("\n--- Q33 ---")
first = [10, 20, 30]
second = first
second.append(40)
print("First list:", first)
print("Second list:", second)
print("Same object:", first is second)

# Q34
print("\n--- Q34 ---")
original = [2, 4, 6, 8]
copied = original.copy()
copied.append(10)
print("Original list:", original)
print("Copied list:", copied)
print("Same object:", id(original) == id(copied))

# Q35
print("\n--- Q35 ---")
original = [[1, 2], [3, 4]]
copied = original.copy()
copied[0].append(5)
copied[1] = [7, 8]
print("Original:", original)
print("Copied:", copied)

# Q36
print("\n--- Q36 ---")
numbers = [10, 20, 40, 50]
num = int(input("Enter a number: "))
position = int(input("Enter an index: "))
numbers.insert(position, num)
print("Updated list:", numbers)

# Q37
print("\n--- Q37 ---")
names = ["Riya", "Aman", "Karan"]
names.insert(0, input("Enter a name: "))
print("Updated names:", names)

# Q38
print("\n--- Q38 ---")
morning_batch = ["Aarav", "Riya", "Kabir"]
evening_batch = ["Meera", "Dev"]
morning_batch.extend(evening_batch)
print("Morning batch:", morning_batch)
print("Evening batch:", evening_batch)

# Q39
print("\n--- Q39 ---")
numbers = []
numbers.extend([10, 20])
numbers.extend([30, 40, 50])
print("Final list:", numbers)
print("Length:", len(numbers))

# Q40
print("\n--- Q40 ---")
numbers = [10, 20, 30, 40, 50]
removed = numbers.pop()
print("Updated list:", numbers)
print("Removed value:", removed)

# Q41
print("\n--- Q41 ---")
numbers = [5, 10, 15, 20, 25, 30]
position = int(input("Enter index to remove: "))
removed = numbers.pop(position)
print("Removed value:", removed)
print("Updated list:", numbers)

# Q42
print("\n--- Q42 ---")
numbers = [10, 20, 30, 20, 40, 20]
value = int(input("Enter value to remove: "))
if value in numbers:
    numbers.remove(value)
    print("Updated list:", numbers)
else:
    print("Value not found.")

# Q43
print("\n--- Q43 ---")
numbers = [10, 20, 30, 40, 50, 60, 70]
del numbers[1]
del numbers[2:4]
print("Final list:", numbers)

# Q44
print("\n--- Q44 ---")
subjects = ["Python", "Maths", "English", "Physics"]
subjects.clear()
print("Subjects:", subjects)
print("Length:", len(subjects))

# Q45
print("\n--- Q45 ---")
numbers = [12, 25, 18, 25, 30, 25]
num = int(input("Enter number to search: "))
print("First occurrence index:", numbers.index(num))

# Q46
print("\n--- Q46 ---")
numbers = [2, 4, 2, 6, 2, 8, 4, 10]
num = int(input("Enter number: "))
print(f"{num} occurs {numbers.count(num)} times.")

# Q47
print("\n--- Q47 ---")
numbers = [45, 12, 78, 23, 9, 56]
numbers.sort()
print("Ascending order:", numbers)
numbers.sort(reverse=True)
print("Descending order:", numbers)

# Q48
print("\n--- Q48 ---")
names = ["Rohan", "Aman", "Meera", "Karan", "Asha"]
names.sort()
print("Sorted names:", names)

# Q49
print("\n--- Q49 ---")
numbers = [10, 30, 20, 50, 40]
print("Before reverse:", numbers)
numbers.reverse()
print("After reverse:", numbers)

# Q50
print("\n--- Q50 ---")
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
print("First element:", matrix[0][0])
matrix[0][0] = 10
print("\nUpdated matrix:", matrix)
print("\nMatrix elements:")
for row in matrix:
    for element in row:
        print(element)