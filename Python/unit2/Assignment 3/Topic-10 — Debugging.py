
 
# ============================================================
# TOPIC 10 - DEBUGGING
# ============================================================
 
# ---------- Q54. String and Integer ----------
# Original (incorrect) code:
# age = input("Enter age: ")
# print("Age after 5 years:", age + 5)
#
# Error: input() always returns a string, so "age + 5" tries to add
# a string and an integer, which raises a TypeError.
#
# Corrected code:
age = input("Enter age: ")
age = int(age)
print("Age after 5 years:", age + 5)
 
 
# ---------- Q55. Incorrect Quotes ----------
# Original (incorrect) code:
# print('It's Python')
#
# Error: The single quote inside "It's" ends the string early,
# causing a SyntaxError.
#
# Corrected code:
print("It's Python")
 
 
# ---------- Q56. Incorrect Slicing Syntax ----------
# Original (incorrect) code:
# text = "Python"
# print(text[1,4])
#
# Error: Slicing needs a colon (:), not a comma. text[1,4] is
# treated as indexing with a tuple, which raises a TypeError.
#
# Corrected code:
text = "Python"
print(text[1:4])
 
 
# ---------- Q57. Incorrect split() Separator ----------
# Original code:
# a, b = input().split(",")
# User enters: 10 20
#
# The program fails because split(",") looks for a comma in the
# input, but the input "10 20" has no comma. So split() returns a
# single-element list ["10 20"], and unpacking it into two
# variables (a, b) raises a ValueError.
#
# Corrected code for the given input (space-separated values):
a, b = input().split()
print(a, b)
 
 
# ---------- Q58. String Addition vs Numeric Addition ----------
a, b = input().split()
print(a + b)
# Input: 10 20 -> Output: 1020
# Because a and b are strings, "+" performs string concatenation,
# not numeric addition.
 
# Corrected version for numeric addition:
a, b = input().split()
a = int(a)
b = int(b)
print(a + b)
 
 
# ---------- Q59. Escape Sequence Debugging ----------
# Original (incorrect) code:
# print("C:\new\test")
#
# Problem: "\n" is interpreted as a newline escape sequence and
# "\t" is interpreted as a tab escape sequence, so the output does
# not look like "C:\new\test" as intended.
#
# Corrected code:
print("C:\\new\\test")