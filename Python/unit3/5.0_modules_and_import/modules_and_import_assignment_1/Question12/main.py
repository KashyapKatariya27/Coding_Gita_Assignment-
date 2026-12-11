from student_utils.marks import calculate_total, calculate_percentage
from student_utils.result import check_pass, calculate_grade
from student_utils.display import display_report

name = input("Enter student name: ")
m1 = int(input("Enter marks in Python: "))
m2 = int(input("Enter marks in Java: "))
m3 = int(input("Enter marks in C: "))

total = calculate_total(m1, m2, m3)
percentage = calculate_percentage(total)
grade = calculate_grade(percentage)
result = check_pass(m1, m2, m3)

display_report(name, total, percentage, grade, result)