
# ============================================================
# TOPIC 5 - STRING INDEXING
# ============================================================
 
# ---------- Q19. Basic Indexing ----------
text = "PYTHON"
 
print(text[0])   # First character  -> P
print(text[1])   # Second character -> Y
print(text[-1])  # Last character   -> N
print(text[-2])  # Second-last      -> O
 
 
# ---------- Q20. Positive and Negative Indexing ----------
text = "COMPUTER"
 
print(text[0])   # C
print(text[3])   # P
print(text[-1])  # R
print(text[-3])  # T
 
 
# ---------- Q21. Predict the Output ----------
text = "PYTHON"
 
print(text[0])   # P
print(text[2])   # T
print(text[-1])  # N
print(text[-2])  # O
 
 
# ---------- Q22. Indexing a User Input ----------
word = input("Enter a word: ")
print(word[0])
print(word[-1])
 
 
# ---------- Q23. Think Carefully About Indexing ----------
word = "PROGRAM"
 
print(word[0])   # P
print(word[2])   # O
print(word[-1])  # M
print(word[-4])  # G