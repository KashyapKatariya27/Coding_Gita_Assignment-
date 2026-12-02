# Q1
def q1():
    n = int(input())
    for i in range(n):
        for j in range(n):
            put("*")
        print()


# Q2
def q2():
    r = int(input())
    c = int(input())
    for i in range(r):
        for j in range(c):
            put("*")
        print()


# Q3
def q3():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put("*")
        print()


# Q4
def q4():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(j)
        print()


# Q5
def q5():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(i)
        print()


# Q6
def q6():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(chr(64 + i))
        print()


# Q7
def q7():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(chr(64 + j))
        print()


# Q8
def q8():
    n = int(input())
    c = 1
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(c)
            if j < i:
                put(" ")
            c += 1
        print()


# Q9
def q9():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(1 if (i + j) % 2 == 0 else 0)
            if j < i:
                put(" ")
        print()


# Q10
def q10():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(i):
            put("*")
        print()


# Q11
def q11():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(1, i + 1):
            put(j)
        print()


# Q12
def q12():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(1, i + 1):
            put(chr(64 + j))
        print()


# Q13
def q13():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(i):
            put("*")
        print()


# Q14
def q14():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i - 1):
            put(" ")
        for j in range(n - i + 1):
            put("*")
        print()


# Q15
def q15():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(2 * i - 1):
            put("*")
        print()


# Q16
def q16():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(n - i):
            put(" ")
        for j in range(2 * i - 1):
            put("*")
        print()


# Q17
def q17():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(2 * i - 1):
            put("*")
        print()
    for i in range(n - 1, 0, -1):
        for j in range(n - i):
            put(" ")
        for j in range(2 * i - 1):
            put("*")
        print()


# Q18
def q18():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(n):
            put("*")
        print()


# Q19
def q19():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            put(j)
        for j in range(2 * (n - i)):
            put(" ")
        for j in range(i, 0, -1):
            put(j)
        print()


# Q20
def q20():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(1, i + 1):
            put(j)
            if j < i:
                put(" ")
        print()


# Q21
def q21():
    n = int(input())
    for i in range(1, n + 1):
        num_row(i, n)


# Q22
def q22():
    n = int(input())
    for i in range(1, n + 1):
        alpha_row(i, n)


# Q23
def q23():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i + 1, n + 1):
            put(chr(64 + j))
            if j < n:
                put(" ")
        print()


# Q24
def q24():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i):
            put("*")
        print()
    for i in range(n - 1, 0, -1):
        for j in range(i):
            put("*")
        print()


# Q25
def q25():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(1, i + 1):
            put(j)
        print()
    for i in range(2, n + 1):
        for j in range(1, i + 1):
            put(j)
        print()


# Q26
def q26():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(1, i + 1):
            put(chr(64 + j))
        print()
    for i in range(2, n + 1):
        for j in range(1, i + 1):
            put(chr(64 + j))
        print()


# Q27
def q27():
    n = int(input())
    for i in range(n):
        for j in range(n):
            put("*" if (i + j) % 2 == 0 else "#")
        print()


# Q28
def q28():
    n = int(input())
    for i in range(n):
        for j in range(n):
            put(1 if (i + j) % 2 == 0 else 0)
        print()


# Q29
def q29():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            put(i * j)
            if j < n:
                put(" ")
        print()


# Q30
def q30():
    n = int(input())
    for i in range(1, n + 1):
        if i % 2 == 1:
            for j in range(1, i + 1):
                put(j)
        else:
            for j in range(i, 0, -1):
                put(j)
        print()


# Q31
def q31():
    n = int(input())
    for i in range(1, n + 1):
        num_row(i, n)
    for i in range(n - 1, 0, -1):
        num_row(i, n)


# Q32
def q32():
    n = int(input())
    size = 2 * n - 1
    for i in range(size):
        for j in range(size):
            a = min(i, j, size - 1 - i, size - 1 - j)
            put(n - a)
            if j < size - 1:
                put(" ")
        print()


# Q33
def q33():
    n = int(input())
    for i in range(n):
        for j in range(n):
            if i == 0 or i == n - 1 or j == 0 or j == n - 1:
                put("*")
            else:
                put(" ")
        print()


# Q34
def q34():
    r = int(input())
    c = int(input())
    for i in range(r):
        for j in range(c):
            if i == 0 or i == r - 1 or j == 0 or j == c - 1:
                put("*")
            else:
                put(" ")
        print()


# Q35
def q35():
    n = int(input())
    for i in range(n):
        for j in range(n):
            if i == 0 or i == n - 1 or j == 0 or j == n - 1:
                put(1)
            else:
                put(0)
        print()


# Q36
def q36():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            if j == 1 or j == i or i == n:
                put("*")
            else:
                put(" ")
        print()


# Q37
def q37():
    n = int(input())
    for i in range(1, n + 1):
        length = n - i + 1
        for j in range(1, length + 1):
            if j == 1 or j == length or i == 1:
                put("*")
            else:
                put(" ")
        print()


# Q38
def q38():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(1, 2 * i):
            if j == 1 or j == 2 * i - 1 or i == n:
                put("*")
            else:
                put(" ")
        print()


# Q39
def q39():
    n = int(input())
    for i in range(1, n + 1):
        hollow_row(i, n)
    for i in range(n - 1, 0, -1):
        hollow_row(i, n)


# Q40
def q40():
    n = int(input())
    for i in range(n):
        last = max(i, n - 1 - i)
        for j in range(last + 1):
            if j == i or j == n - 1 - i:
                put("*")
            else:
                put(" ")
        print()


# Q41
def q41():
    n = int(input())
    mid = n // 2
    for i in range(n):
        last = n - 1 if i == mid else max(i, n - 1 - i)
        for j in range(last + 1):
            if j == i or j == n - 1 - i or i == mid:
                put("*")
            else:
                put(" ")
        print()


# Q42
def q42():
    n = int(input())
    for i in range(n):
        last = max(i, n - 1 - i)
        for j in range(last + 1):
            if j == i or j == n - 1 - i:
                put("*")
            else:
                put(" ")
        print()


# Q43
def q43():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i):
            put("*")
        for j in range(2 * (n - i)):
            put(" ")
        for j in range(i):
            put("*")
        print()
    for i in range(n - 1, 0, -1):
        for j in range(i):
            put("*")
        for j in range(2 * (n - i)):
            put(" ")
        for j in range(i):
            put("*")
        print()


def hollow_hourglass_row(i, n):
    w = 2 * (n - i) - 1
    for j in range(i):
        put(" ")
    for j in range(w):
        if j == 0 or j == w - 1 or i == 0:
            put("*")
        else:
            put(" ")
    print()


# Q44
def q44():
    n = int(input())
    for i in range(n):
        hollow_hourglass_row(i, n)
    for i in range(n - 2, -1, -1):
        hollow_hourglass_row(i, n)


# Q45
def q45():
    n = int(input())
    for i in range(1, n + 1):
        alpha_row(i, n)
    for i in range(n - 1, 0, -1):
        alpha_row(i, n)


# Q46
def q46():
    n = int(input())
    for i in range(n):
        for j in range(n - 1 - i):
            put(" ")
        c = 1
        for j in range(i + 1):
            put(c)
            if j < i:
                put(" ")
            c = c * (i - j) // (j + 1)
        print()


# Q47
def q47():
    n = int(input())
    for i in range(heart_rows(n)):
        a, b, c, d = heart_seg(i, n)
        for j in range(d + 1):
            if (a <= j <= b) or (c <= j <= d):
                put("*")
            else:
                put(" ")
        print()


# Q48
def q48():
    n = int(input())
    for i in range(heart_rows(n)):
        a, b, c, d = heart_seg(i, n)
        for j in range(d + 1):
            if heart_filled(i, j, n) and not (
                heart_filled(i - 1, j, n)
                and heart_filled(i + 1, j, n)
                and heart_filled(i, j - 1, n)
                and heart_filled(i, j + 1, n)
            ):
                put("*")
            else:
                put(" ")
        print()


# Q49
def q49():
    n = int(input())
    mid = n // 2
    for i in range(n):
        last = n - 1 if i == mid else max(i, n - 1 - i)
        for j in range(last + 1):
            if j == i or j == n - 1 - i or i == mid:
                put("*")
            else:
                put(" ")
        print()


# Q50
def q50():
    n = int(input())
    sym = input()
    for i in range(n):
        for j in range(n):
            put(sym)
        print()


# Q51
def q51():
    r = int(input())
    c = int(input())
    for i in range(r):
        for j in range(c):
            if i == 0 or i == r - 1 or j == 0 or j == c - 1:
                put("*")
            else:
                put(" ")
        print()


# Q52
def q52():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(i):
            put(chr(65 + j))
            if j < i - 1:
                put(" ")
        print()


# Q53
def q53():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(1, i + 1):
            put(j)
            if j < i:
                put(" ")
        print()


# Q54
def q54():
    n = int(input())
    for i in range(n):
        for j in range(n):
            put("*")
            if j < n - 1:
                put(" ")
        print()


# Q55
def q55():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(2 * i - 1):
            put("*")
        print()


# Q56
def q56():
    n = int(input())
    for i in range(n, 0, -1):
        for j in range(i):
            put("*")
        print()


# Q57
def q57():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i):
            put("*")
        print()


# Q58
def q58():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i - 1):
            put(" ")
        for j in range(n - i + 1):
            put("*")
        print()


# Q59
def q59():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(n - i):
            put(" ")
        for j in range(i):
            put("*")
        print()


# Q60
def q60():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i - 1):
            put(" ")
        for j in range(i, n + 1):
            put(j)
            if j < n:
                put(" ")
        print()


# Q61
def q61():
    n = int(input())
    for i in range(n):
        for j in range(n):
            if j < i:
                put(" ")
            elif i == 0 or j == i or j == n - 1:
                put("*")
            else:
                put(" ")
        print()


# Q62
def q62():
    n = int(input())
    for i in range(1, n + 1):
        hollow_row(i, n)
    for i in range(n - 1, 0, -1):
        hollow_row(i, n)


# Q63
def q63():
    n = int(input())
    for i in range(n):
        w = 2 * (n - i) - 1
        for j in range(i):
            put(" ")
        for j in range(w):
            if j == 0 or j == w - 1:
                put("*")
            else:
                put(" ")
        print()
    for i in range(n - 2, -1, -1):
        w = 2 * (n - i) - 1
        for j in range(i):
            put(" ")
        for j in range(w):
            if j == 0 or j == w - 1:
                put("*")
            else:
                put(" ")
        print()


# Q64
def q64():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(i):
            put("*")
        print()
    for i in range(n - 1, 0, -1):
        for j in range(i):
            put("*")
        print()


# Q65
def q65():
    for n in range(3, 8, 2):
        for i in range(1, n + 1):
            for j in range(n - i):
                put(" ")
            for j in range(2 * i - 1):
                put("*")
            print()
        print()


# Q66
def q66():
    n = abs(int(input()))
    if n == 0:
        print(1)
        return
    count = 0
    while n > 0:
        count += 1
        n //= 10
    print(count)


# Q67
def q67():
    n = abs(int(input()))
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    print(total)


# Q68
def q68():
    n = abs(int(input()))
    if n == 0:
        print(0)
        return
    prod = 1
    while n > 0:
        prod *= n % 10
        n //= 10
    print(prod)


# Q69
def q69():
    n = int(input())
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    print(rev)


# Q70
def q70():
    n = int(input())
    original = n
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    print(rev == original)


# Q71
def q71():
    n = int(input())
    print(is_prime(n))


# Q72
def q72():
    n = int(input())
    first = True
    for i in range(2, n + 1):
        if is_prime(i):
            if not first:
                put(" ")
            put(i)
            first = False
    print()


# Q73
def q73():
    n = int(input())
    a, b = 0, 1
    for i in range(n):
        put(a)
        if i < n - 1:
            put(" ")
        a, b = b, a + b
    print()


# Q74
def q74():
    a = int(input())
    b = int(input())
    print(gcd_of(a, b))


# Q75
def q75():
    a = int(input())
    b = int(input())
    print(a * b // gcd_of(a, b))


# Q76
def q76():
    s = input()
    count = 0
    for ch in s:
        count += 1
    print(count)


# Q77
def q77():
    s = input()
    for ch in s:
        print(ch)


# Q78
def q78():
    s = input()
    count = 0
    for ch in s:
        if ch in "aeiouAEIOU":
            count += 1
    print(count)


# Q79
def q79():
    s = input()
    count = 0
    for ch in s:
        if ch.isalpha() and ch.isascii() and ch not in "aeiouAEIOU":
            count += 1
    print(count)


# Q80
def q80():
    s = input()
    out = ""
    for ch in s:
        if "a" <= ch <= "z":
            out += chr(ord(ch) - 32)
        else:
            out += ch
    print(out)


# Q81
def q81():
    s = input()
    out = ""
    for ch in s:
        if "A" <= ch <= "Z":
            out += chr(ord(ch) + 32)
        else:
            out += ch
    print(out)


# Q82
def q82():
    s = input()
    out = ""
    for ch in s:
        out = ch + out
    print(out)


# Q83
def q83():
    s = input()
    n = 0
    for ch in s:
        n += 1
    result = True
    for i in range(n // 2):
        if s[i] != s[n - 1 - i]:
            result = False
            break
    print(result)


# Q84
def q84():
    s = input()
    count = 0
    for ch in s:
        if ch == "a" or ch == "A":
            count += 1
    print(count)


# Q85
def q85():
    s = input()
    out = ""
    for ch in s:
        if ch != " ":
            out += ch
    print(out)


# Q86
def q86():
    s = input()
    count = 0
    in_word = False
    for ch in s:
        if ch != " ":
            if not in_word:
                count += 1
                in_word = True
        else:
            in_word = False
    print(count)


# Q87
def q87():
    s = input()
    out = ""
    for ch in s:
        if ch == "a":
            out += "e"
        else:
            out += ch
    print(out)


# Q88
def q88():
    s = input()
    c = input()
    found = False
    for ch in s:
        if ch == c:
            found = True
            break
    print(found)


# Q89
def q89():
    a = input()
    b = input()
    print(a == b)


# Q90
def q90():
    s = input()
    count = 0
    for ch in s:
        if "0" <= ch <= "9":
            count += 1
    print(count)


# Q91
def q91():
    s = input()
    count = 0
    for ch in s:
        if "A" <= ch <= "Z":
            count += 1
    print(count)


# Q92
def q92():
    s = input()
    count = 0
    for ch in s:
        if "a" <= ch <= "z":
            count += 1
    print(count)


# Q93
def q93():
    s = input()
    out = ""
    for ch in s:
        if ch not in "aeiouAEIOU":
            out += ch
    print(out)


# Q94
def q94():
    s = input()
    out = ""
    for ch in s:
        if not ("0" <= ch <= "9"):
            out += ch
    print(out)


# Q95
def q95():
    s = input()
    out = ""
    for ch in s:
        if "a" <= ch <= "z":
            out += chr(ord(ch) - 32)
        elif "A" <= ch <= "Z":
            out += chr(ord(ch) + 32)
        else:
            out += ch
    print(out)


# Q96
def q96():
    n = int(input())
    k = int(input())
    for i in range(1, n + 1):
        for j in range(1, k + 1):
            print(f"{i} x {j} = {i * j}")


# Q97
def q97():
    n = int(input())
    for i in range(1, n + 1):
        put(f"{i}:")
        for d in range(1, i + 1):
            if i % d == 0:
                put(f" {d}")
        print()


# Q98
def q98():
    n = int(input())
    for i in range(1, n + 1):
        count = 0
        for d in range(1, i + 1):
            if i % d == 0:
                count += 1
        print(f"{i}: {count}")


# Q99
def q99():
    n = int(input())
    for i in range(1, n + 1):
        total = 0
        for d in range(1, i):
            if i % d == 0:
                total += d
        if total == i:
            print(i)


# Q100
def q100():
    n = int(input())
    first = True
    for i in range(2, n + 1):
        prime = True
        for d in range(2, i):
            if d * d > i:
                break
            if i % d == 0:
                prime = False
                break
        if prime:
            if not first:
                put(" ")
            put(i)
            first = False
    print()


# Q101
def q101():
    number = input().strip()
    target = int(input())
    n = len(number)
    for i in range(n):
        for j in range(i + 1, n):
            if int(number[i]) + int(number[j]) == target:
                print(number[i], number[j])


# Q102
def q102():
    number = input().strip()
    d = int(input())
    n = len(number)
    for i in range(n):
        for j in range(i + 1, n):
            if abs(int(number[i]) - int(number[j])) == d:
                print(number[i], number[j])


# Q103
def q103():
    number = input().strip()
    n = len(number)
    for i in range(n):
        earlier = False
        for j in range(i):
            if number[j] == number[i]:
                earlier = True
                break
        if earlier:
            continue
        later = False
        for j in range(i + 1, n):
            if number[j] == number[i]:
                later = True
                break
        if later:
            print(number[i])


# Q104
def q104():
    number = input().strip()
    n = len(number)
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if number[i] == number[j]:
                count += 1
    print(count)


# Q105
def q105():
    first = input()
    second = input()
    for i in range(len(first)):
        earlier = False
        for j in range(i):
            if first[j] == first[i]:
                earlier = True
                break
        if earlier:
            continue
        for k in range(len(second)):
            if second[k] == first[i]:
                print(first[i])
                break


# Q106
def q106():
    first = input()
    second = input()
    found = False
    for a in first:
        for b in second:
            if a == b:
                found = True
                break
        if found:
            break
    print(found)


# Q107
def q107():
    rows = int(input())
    seats = int(input())
    for r in range(1, rows + 1):
        put(f"Row {r}:")
        for s in range(1, seats + 1):
            put(f" {s}")
        print()


# Q108
def q108():
    students = int(input())
    tests = int(input())
    class_total = 0
    for s in range(1, students + 1):
        total = 0
        for t in range(tests):
            total += int(input())
        print(f"Student {s} total: {total}")
        class_total += total
    print(f"Class total: {class_total}")


# Q109
def q109():
    days = int(input())
    stations = int(input())
    for d in range(1, days + 1):
        total = 0
        for s in range(stations):
            total += int(input())
        print(f"Day {d} total: {total}")


# Q110
def q110():
    groups = int(input())
    k = int(input())
    for g in range(groups):
        largest = 0
        for i in range(k):
            x = int(input())
            if i == 0 or x > largest:
                largest = x
        print(largest)


# Q111
def q111():
    g1 = 0
    g2 = 0
    p1 = 0
    p2 = 0
    p3 = 0
    for g in range(2):
        for pos in range(3):
            x = int(input())
            if g == 0:
                g1 += x
            else:
                g2 += x
            if pos == 0:
                p1 += x
            elif pos == 1:
                p2 += x
            else:
                p3 += x
    print(f"Group sums: {g1} {g2}")
    print(f"Position sums: {p1} {p2} {p3}")


# Q112
def q112():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            put(i + j)
            if j < n:
                put(" ")
        print()


# Q113
def q113():
    n = int(input())
    count = 0
    for i in range(n):
        if int(input()) == 0:
            count += 1
    print(count)


# Q114
def q114():
    r = int(input())
    c = int(input())
    for i in range(r):
        for j in range(c):
            put(f"({i}, {j})")
            if j < c - 1:
                put(" ")
        print()


# Q115
def q115():
    text = input()
    pattern = input()
    n = len(text)
    m = len(pattern)
    first = True
    for i in range(n - m + 1):
        match = True
        for j in range(m):
            if text[i + j] != pattern[j]:
                match = False
                break
        if match:
            if not first:
                put(" ")
            put(i)
            first = False
    print()


# Q116
def q116():
    s = input()
    n = len(s)
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if s[i] == s[j]:
                count += 1
    print(count)


# Q117
def q117():
    a = input()
    b = input()
    if len(a) != len(b):
        print(False)
        return
    result = True
    for ch in a:
        ca = 0
        for x in a:
            if x == ch:
                ca += 1
        cb = 0
        for y in b:
            if y == ch:
                cb += 1
        if ca != cb:
            result = False
            break
    print(result)


# Q118
def q118():
    s = input()
    n = len(s)
    for i in range(n):
        earlier = False
        for j in range(i):
            if s[j] == s[i]:
                earlier = True
                break
        if earlier:
            continue
        count = 0
        for k in range(n):
            if s[k] == s[i]:
                count += 1
        print(f"{s[i]}: {count}")


# Q119
def q119():
    s = input()
    n = len(s)
    i = 0
    while i < n:
        j = i
        while j < n and s[j] == s[i]:
            j += 1
        if j - i >= 2:
            print(f"{s[i]}: {j - i}")
        i = j


# Q120
def q120():
    a = input()
    b = input()
    count = 0
    for i in range(len(a)):
        if a[i] != b[i]:
            count += 1
    print(count)


# Q121
def q121():
    n = int(input())
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            for c in range(b + 1, n + 1):
                if a * a + b * b == c * c:
                    print(a, b, c)


# Q122
def q122():
    n = int(input())
    for i in range(2, n + 1):
        total = 0
        for d in range(1, i):
            if i % d == 0:
                total += d
        if total == i:
            print(i)


# Q123
def q123():
    n = int(input())
    first = True
    for i in range(1, n + 1):
        for j in range(i, n + 1):
            prod = i * j
            duplicate = False
            for i2 in range(1, i + 1):
                for j2 in range(i2, n + 1):
                    if i2 == i and j2 == j:
                        break
                    if i2 * j2 == prod:
                        duplicate = True
                        break
                if duplicate or i2 == i:
                    break
            if not duplicate:
                if not first:
                    put(" ")
                put(prod)
                first = False
    print()


# Q124
def q124():
    n = int(input())
    for a in range(2, n // 2 + 1):
        b = n - a
        if is_prime(a) and is_prime(b):
            print(a, b)


# Q125
def q125():
    n = int(input())
    sums = ""
    for i in range(1, n + 1):
        total = 0
        for j in range(1, n + 1):
            put(i + j)
            if j < n:
                put(" ")
            total += i + j
        print()
        if i > 1:
            sums += " "
        sums += str(total)
    print("Row sums: " + sums)


# Q126
def q126():
    n = int(input())
    prev2 = 0
    prev1 = 0
    count = 0
    for i in range(n):
        cur = int(input())
        if i >= 2 and prev1 > prev2 and prev1 > cur:
            count += 1
        prev2 = prev1
        prev1 = cur
    print(count)


# Q127
def q127():
    number = input().strip()
    n = len(number)
    found = False
    for i in range(n):
        for j in range(i + 1, n):
            s1 = int(number[i]) + int(number[j])
            for k in range(n):
                for l in range(k + 1, n):
                    if (k, l) != (i, j) and int(number[k]) + int(number[l]) == s1:
                        found = True
    if found:
        print("Repeated pair sums exist")
    else:
        print("No repeated pair sums")


# Q128
def q128():
    n = int(input())
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            put(abs(i - j))
            if j < n:
                put(" ")
        print()


# Q129
def q129():
    number = input().strip()
    n = len(number)
    count = 0
    for i in range(1, n - 1):
        if number[i] > number[i - 1] and number[i] > number[i + 1]:
            count += 1
    print(count)


# Q130
def q130():
    number = input().strip()
    n = len(number)
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if number[i] < number[j]:
                count += 1
    print(count)


# Q131
def q131():
    s = input()
    n = len(s)
    for i in range(n):
        earlier = False
        for j in range(i):
            if s[j] == s[i]:
                earlier = True
                break
        if earlier:
            continue
        count = 0
        for k in range(n):
            if s[k] == s[i]:
                count += 1
        put(s[i] + str(count))
    print()


if __name__ == "__main__":
    fn = globals().get("q" + input().strip())
    if fn:
        fn()