
 
# ============================================================
# TOPIC 4 - ASCII AND UNICODE
# ============================================================
 
# ---------- Q12. Find Character Codes ----------
print(ord("A"))  # 65
print(ord("a"))  # 97
print(ord("Z"))  # 90
print(ord("z"))  # 122
print(ord("0"))  # 48
print(ord("9"))  # 57
print(ord("@"))  # 64
 
 
# ---------- Q13. Convert Codes to Characters ----------
print(chr(65))  # A
print(chr(66))  # B
print(chr(97))  # a
print(chr(98))  # b
print(chr(48))  # 0
print(chr(57))  # 9
print(chr(64))  # @
 
 
# ---------- Q14. Uppercase and Lowercase ----------
print(ord("A"))  # 65
print(ord("a"))  # 97
print(ord("B"))  # 66
print(ord("b"))  # 98
# 1. ord("a") is larger than ord("A")
# 2. The difference between ord("a") and ord("A") is 32
# 3. Yes, the difference is the same (32) for "B" and "b"
 
 
# ---------- Q15. Character Code Program ----------
char = input("Enter one character: ")
print(ord(char))
 
 
# ---------- Q16. Next Character ----------
letter = input("Enter an uppercase letter: ")
next_letter = chr(ord(letter) + 1)
print(next_letter)
 
 
# ---------- Q17. Character Comparison and Unicode ----------
print("A" < "B")  # True  -> ord("A")=65, ord("B")=66
print("a" < "b")  # True  -> ord("a")=97, ord("b")=98
print("A" < "a")  # True  -> ord("A")=65, ord("a")=97
print("0" < "9")  # True  -> ord("0")=48, ord("9")=57
# Character comparison in Python compares the Unicode code points
# of the characters, which is why these results occur.
 
 
# ---------- Q18. Unicode Character Challenge ----------
symbol1 = chr(9731)
symbol2 = chr(9829)
symbol3 = chr(8377)
 
print(symbol1)
print(symbol2)
print(symbol3)
 
print(ord(symbol1))
print(ord(symbol2))
print(ord(symbol3))