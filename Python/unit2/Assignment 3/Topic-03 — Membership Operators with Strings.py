
# ============================================================
# TOPIC 3 - MEMBERSHIP OPERATORS WITH STRINGS
# ============================================================
 
# ---------- Q7. Basic Membership ----------
text = "Python Programming"
 
print("Python" in text)      # True
print("Java" in text)        # False
print("Python" not in text)  # False
 
 
# ---------- Q8. Character Membership ----------
word = "computer"
 
print("p" in word)      # 1. True
print("x" in word)      # 2. False
print("c" not in word)  # 3. False
 
 
# ---------- Q9. Case Sensitivity in Membership ----------
text = "Python"
 
print("P" in text)       # True
print("p" in text)       # False
print("Python" in text)  # True
print("python" in text)  # False
# The results differ because membership checking is case-sensitive,
# just like string comparison. "P" and "p" are different characters.
 
 
# ---------- Q10. Membership with User Input ----------
word = input("Enter a word or sentence: ")
print("a" in word)
 
 
# ---------- Q11. Email Symbol Check ----------
email = input("Enter an email address: ")
print("@" in email)
