 
# ============================================================
# TOPIC 6 - STRING SLICING
# ============================================================
 
# ---------- Q24. Basic Slicing ----------
text = "PYTHON"
 
print(text[0:3])  # PYT
print(text[2:5])  # THO
print(text[1:6])  # YTHON
 
 
# ---------- Q25. Start and Stop ----------
text = "PROGRAMMING"
 
print(text[:4])   # PROG
print(text[4:])   # RAMMING
print(text[:])    # PROGRAMMING
 
 
# ---------- Q26. Negative Slicing ----------
text = "COMPUTER"
 
print(text[-5:])    # MPUTER
print(text[:-3])    # COMPU
print(text[-6:-2])  # MPUT
 
 
# ---------- Q27. Step in Slicing ----------
text = "PYTHON"
 
print(text[::2])    # PTO
print(text[1::2])   # YHN
print(text[::-1])   # NOHTYP
 
 
# ---------- Q28. Reverse a String ----------
text = input("Enter a string: ")
print(text[::-1])
 
 
# ---------- Q29. Alternate Characters ----------
text = input("Enter a string: ")
print(text[::2])
 
 
# ---------- Q30. Extract First and Last Three Characters ----------
text = input("Enter a string: ")
print(text[:3])
print(text[-3:])
 
 
# ---------- Q31. Slicing Challenge ----------
text = "ABCDEFGHIJ"
 
print(text[2:8:2])   # CEG   -> start=2, stop=8, step=2
print(text[8:2:-2])  # IGE   -> start=8, stop=2, step=-2
print(text[::-2])    # JHFDB -> start=None, stop=None, step=-2
 
 
# ---------- Q32. Slice Without Counting from the Beginning ----------
text = "BTECH-CSE-2026"
 
print(text[:5])    # BTECH
print(text[6:9])   # CSE
print(text[10:])   # 2026