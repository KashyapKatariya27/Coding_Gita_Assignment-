from student.student_utils import calculate_total, calculate_percentage, check_pass

name = input("Enter student name: ")
m1 = int(input("Enter marks in Python: "))
m2 = int(input("Enter marks in Java: "))
m3 = int(input("Enter marks in C: "))

total = calculate_total(m1, m2, m3)
percentage = calculate_percentage(total)
result = check_pass(m1, m2, m3)

print("\n----- STUDENT RESULT -----")
print("Name:", name)
print("Total Marks:", total)
print("Percentage:", percentage)
print("Result:", result)