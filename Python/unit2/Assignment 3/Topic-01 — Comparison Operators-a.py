 
# ============================================================
# TOPIC 1 - COMPARISON OPERATORS
# ============================================================
 
# ---------- Q1. Predict the Output ----------
a = 15
b = 20
 
print(a < b)   # True
print(a > b)   # False
print(a == b)  # False
print(a != b)  # True
print(a <= b)  # True
print(a >= b)  # False
 
 
# ---------- Q2. Compare Expressions ----------
x = 10
y = 10
 
print(x == y)  # True
print(x != y)  # False
print(x < y)   # False
print(x <= y)  # True
print(x >= y)  # True
 
 
# ---------- Q3. Comparison with Arithmetic ----------
a = 10
b = 5
 
print(a + b == 15)   # True
print(a * b > 40)    # True
print(a - b != 5)    # False
print(a // b == 2)   # True
 
 
# ---------- Q4. String Comparison ----------
print("Python" == "Python")  # True
print("Python" == "python")  # False
print("Hello" != "hello")    # True
# String comparison is case-sensitive because uppercase and lowercase
# letters have different Unicode code points.