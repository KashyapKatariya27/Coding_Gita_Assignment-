
 
# ============================================================
# TOPIC 7 - STRING split()
# ============================================================
 
# ---------- Q33. Basic split() ----------
text = "Python is easy"
print(text.split())
# Output: ['Python', 'is', 'easy']
# By default, split() separates the string at whitespace (spaces).
 
 
# ---------- Q34. Custom Separator ----------
data = "apple,banana,mango"
print(data.split(","))
# Output: ['apple', 'banana', 'mango']
 
 
# ---------- Q35. Separator Not Present ----------
text = "Python is easy"
print(text.split(","))
# Output: ['Python is easy']
# It does not split at the spaces because we explicitly told split()
# to look for a comma "," as the separator, and there is no comma
# in the string, so the whole string is returned as a single element.
 
 
# ---------- Q36. Split a Full Name ----------
full_name = input("Enter full name: ")
first_name, middle_name, last_name = full_name.split()
 
print(first_name)
print(middle_name)
print(last_name)
 
 
# ---------- Q37. Multiple Inputs Using split() ----------
first_name, last_name = input("Enter first and last name: ").split()
 
print(f"First Name: {first_name}")
print(f"Last Name: {last_name}")
 
 
# ---------- Q38. Three Numeric Inputs ----------
n1, n2, n3 = input("Enter three numbers: ").split()
n1 = int(n1)
n2 = int(n2)
n3 = int(n3)
 
print(n1 + n2 + n3)
 
 
# ---------- Q39. Student Record ----------
record = input("Enter record (Name,Age,Course,City): ")
name, age, course, city = record.split(",")
 
print(f"Name: {name}")
print(f"Age: {age}")
print(f"Course: {course}")
print(f"City: {city}")
 
 
# ---------- Q40. Email Analyzer ----------
email = input("Enter email address: ")
username, domain = email.split("@")
 
print(username)
print(domain)
 
 
# ---------- Q41. Sentence Analyzer ----------
sentence = input("Enter a sentence: ")
words = sentence.split()
 
print(f"First word: {words[0]}")
print(f"Last word: {words[-1]}")
print(f"Total words: {len(words)}")