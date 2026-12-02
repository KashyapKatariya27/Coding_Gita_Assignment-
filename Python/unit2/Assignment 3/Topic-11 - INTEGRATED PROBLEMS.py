
 
# ============================================================
# TOPIC 11 - INTEGRATED PROBLEMS
# ============================================================
 
# ---------- Q60. Student Result Information ----------
name = input("Enter student name: ")
m1, m2, m3 = input("Enter three subject marks: ").split()
m1 = int(m1)
m2 = int(m2)
m3 = int(m3)
 
total = m1 + m2 + m3
average = total / 3
 
print(f"Name: {name}")
print(f"Total: {total}")
print(f"Average: {average:.2f}")
 
 
# ---------- Q61. Student ID Analyzer ----------
student_id = input("Enter student ID: ")
degree, batch, branch, roll = student_id.split("-")
 
print(f"Degree: {degree}")
print(f"Batch: {batch}")
print(f"Branch: {branch}")
print(f"Roll Number: {roll}")
 
last_three = student_id[-3:]
roll_number = int(last_three)
print(roll_number)
 
 
# ---------- Q62. Username Generator ----------
full_name = input("Enter full name (First Middle Last): ")
first, middle, last = full_name.split()
 
username = first.lower() + "." + last.lower()
print(username)
 
 
# ---------- Q63. Sentence Information ----------
sentence = input("Enter a sentence: ")
words = sentence.split()
 
print(f"First word: {words[0]}")
print(f"Last word: {words[-1]}")
print(len(words))
 
 
# ---------- Q64. Email Analyzer + Membership ----------
email = input("Enter email address: ")
has_at = "@" in email
username, domain = email.split("@")
 
print(f"@ Present: {has_at}")
print(f"Username: {username}")
print(f"Domain: {domain}")
 
 
# ---------- Q65. Character Analyzer ----------
char = input("Enter a character: ")
code = ord(char)
previous_char = chr(code - 1)
next_char = chr(code + 1)
 
print(f"Character: {char}")
print(f"Code: {code}")
print(f"Previous: {previous_char}")
print(f"Next: {next_char}")
 
 
# ---------- Q66. Product Bill ----------
product = input("Enter product name: ")
price = float(input("Enter price: "))
quantity = int(input("Enter quantity: "))
discount_percentage = float(input("Enter discount percentage: "))
 
subtotal = price * quantity
discount = subtotal * discount_percentage / 100
final_total = subtotal - discount
 
print(f"Product: {product}")
print(f"Price: {price:.2f}")
print(f"Quantity: {quantity}")
print(f"Subtotal: {subtotal:.2f}")
print(f"Discount: {discount:.2f}")
print(f"Final Total: {final_total:.2f}")
 
 
# ---------- Q67. Date Analyzer ----------
date = input("Enter date (DD-MM-YYYY): ")
day, month, year = date.split("-")
 
print(f"Day: {day}")
print(f"Month: {month}")
print(f"Year: {year}")
 
year_from_slice = date[-4:]
print(year_from_slice)
 
 
# ---------- Q68. String Transformation Challenge ----------
text = input("Enter two words: ")
first_word, second_word = text.split()
 
print(f"First Word: {first_word}")
print(f"Second Word: {second_word}")
print(f"First Word Reversed: {first_word[::-1]}")
print(f"Second Word Reversed: {second_word[::-1]}")
 
 
# ---------- Q69. Final Challenge - Student Code Formatter ----------
student_code = input("Enter student code: ")
degree, batch, branch, roll = student_code.split("-")
 
code = f"{degree}/{branch}/{roll}"
 
print(f"Degree: {degree}")
print(f"Batch: {batch}")
print(f"Branch: {branch}")
print(f"Roll: {roll}")
print(f"Code: {code}")
 
 
# ---------- Q70. Final String + Input/Output Challenge ----------
full_name = input("Enter full name (First Middle Last): ")
first_name, middle_name, last_name = full_name.split()
 
first_upper_part = first_name[0:3].upper()
last_lower_part = last_name[1:4].lower()
full_name_reversed = full_name[::-1]
 
print(f"Original: {full_name}")
print(f"First Name: {first_name}")
print(f"Last Name: {last_name}")
print(f"First Name (Upper Part): {first_upper_part}")
print(f"Last Name (Lower Part): {last_lower_part}")
print(f"Full Name Reversed: {full_name_reversed}")