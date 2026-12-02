# Q1
def q1():
    i = 1
    while i <= 4:
        print(i)
        i += 1


# Q2
def q2():
    n = 2
    while n <= 8:
        print(n, end=" ")
        n += 2


# Q3
def q3():
    x = 5
    while x >= 1:
        print(x, end=" ")
        x -= 1


# Q4
def q4():
    count = 7
    while count < 5:
        print("Hello")
        count += 1
    print("Finished")


# Q5
def q5():
    i = 1
    while i <= 4:
        i += 1
        print(i, end=" ")


# Q6
def q6():
    n = 1
    while n <= 3:
        print(n, end=" ")
        n += 1
    print("Done")


# Q7
def q7():
    x = 1
    while x < 10:
        print(x, end=" ")
        x += 2
        x += 1


# Q8
def q8():
    value = 10
    while value > 0:
        value -= 3
        print(value, end=" ")


# Q9
def q9():
    i = 1
    total = 0
    while i <= 4:
        total += i
        i += 1
    print(total)


# Q10
def q10():
    n = 1
    result = 1
    while n <= 4:
        result *= 2
        n += 1
    print(result)


# Q11
def q11():
    n = 11
    while n > 0:
        print(n % 3, end=" ")
        n -= 4


# Q12
def q12():
    number = 583
    while number > 0:
        print(number // 10, end=" ")
        number //= 10


# Q13
def q13():
    i = 1
    while i <= 6:
        if i % 2 == 0:
            print(i, end=" ")
        i += 1


# Q14
def q14():
    n = 1
    while n <= 5:
        print("Even" if n % 2 == 0 else "Odd", end=" ")
        n += 1


# Q15
def q15():
    x = 1
    while x < 10:
        print(x, end=" ")
        x *= 2


# Q16
def q16():
    i = 5
    while i > 0:
        print(i, end=" ")
        i -= 2
    print("Stop:", i)


# Q17
def q17():
    i = 1
    result = ""
    while i <= 4:
        result += "A"
        print(result)
        i += 1


# Q18
def q18():
    word = "PY"
    while len(word) < 6:
        print(word)
        word += "T"
    print(word)


# Q19
def q19():
    x = 3
    while x > 10:
        print("Inside")
        x += 1
    print(x)


# Q20
def q20():
    print("B")


# Q21
def q21():
    n = int(input())
    i = 1
    while i <= n:
        print(i)
        i += 1


# Q22
def q22():
    n = int(input())
    while n >= 1:
        print(n)
        n -= 1


# Q23
def q23():
    n = int(input())
    i = 2
    while i <= n:
        print(i)
        i += 2


# Q24
def q24():
    n = int(input())
    i = 1
    while i <= n:
        print(i)
        i += 2


# Q25
def q25():
    k = int(input())
    n = int(input())
    i = k
    while i <= n:
        print(i)
        i += k


# Q26
def q26():
    n = int(input())
    i = 1
    while i <= 10:
        print(f"{n} x {i} = {n * i}")
        i += 1


# Q27
def q27():
    start = int(input())
    step = int(input())
    count = 0
    while count < 5:
        print(start)
        start += step
        count += 1


# Q28
def q28():
    n = int(input())
    i = 1
    total = 0
    while i <= n:
        total += i
        i += 1
    print(total)


# Q29
def q29():
    n = int(input())
    i = 2
    total = 0
    while i <= n:
        total += i
        i += 2
    print(total)


# Q30
def q30():
    n = int(input())
    i = 1
    total = 0
    while i <= n:
        total += i
        i += 2
    print(total)


# Q31
def q31():
    price = int(input())
    quantity = int(input())
    total = 0
    i = 0
    while i < quantity:
        total += price
        i += 1
    print(total)


# Q32
def q32():
    saving = int(input())
    days = int(input())
    total = 0
    i = 0
    while i < days:
        total += saving
        i += 1
    print(total)


# Q33
def q33():
    base = int(input())
    power = int(input())
    result = 1
    i = 0
    while i < power:
        result *= base
        i += 1
    print(result)


# Q34
def q34():
    n = int(input())
    result = 1
    i = 1
    while i <= n:
        result *= i
        i += 1
    print(result)


# Q35
def q35():
    start = int(input())
    end = int(input())
    total = 0
    while start <= end:
        total += start
        start += 1
    print(total)


# Q36
def q36():
    n = int(input())
    while n >= 2:
        print(n)
        n -= 2


# Q37
def q37():
    n = int(input())
    while n > 0:
        n //= 2
        print(n)


# Q38
def q38():
    n = int(input())
    steps = 0
    while n > 0:
        n -= 3
        steps += 1
    print(steps)


# Q39
def q39():
    saved = int(input())
    daily = int(input())
    target = int(input())
    days = 0
    while saved < target:
        saved += daily
        days += 1
    print(days)


# Q40
def q40():
    start = int(input())
    step = int(input())
    while start >= 0:
        print(start)
        start -= step


# Q41
def q41():
    n = int(input())
    count = 1
    n //= 10
    while n > 0:
        count += 1
        n //= 10
    print(count)


# Q42
def q42():
    n = int(input())
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    print(total)


# Q43
def q43():
    n = int(input())
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    print(rev)


# Q44
def q44():
    n = int(input())
    if n == 0:
        print(0)
        return
    prod = 1
    while n > 0:
        prod *= n % 10
        n //= 10
    print(prod)


# Q45
def q45():
    n = int(input())
    while n > 0:
        print(n % 10)
        n //= 10


# Q46
def q46():
    n = int(input())
    last = n % 10
    while n >= 10:
        n //= 10
    print("First digit:", n)
    print("Last digit:", last)


# Q47
def q47():
    n = int(input())
    count = 0
    if n == 0:
        count = 1
    while n > 0:
        if (n % 10) % 2 == 0:
            count += 1
        n //= 10
    print(count)


# Q48
def q48():
    n = int(input())
    count = 0
    while n > 0:
        if (n % 10) % 2 == 1:
            count += 1
        n //= 10
    print(count)


# Q49
def q49():
    n = int(input())
    total = 0
    while n > 0:
        d = n % 10
        if d % 2 == 0:
            total += d
        n //= 10
    print(total)


# Q50
def q50():
    n = int(input())
    largest = 0
    while n > 0:
        d = n % 10
        if d > largest:
            largest = d
        n //= 10
    print(largest)


# Q51
def q51():
    n = int(input())
    if n == 0:
        print(0)
        return
    smallest = 9
    while n > 0:
        d = n % 10
        if d < smallest:
            smallest = d
        n //= 10
    print(smallest)


# Q52
def q52():
    n = int(input())
    original = n
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    if rev == original:
        print("Palindrome")
    else:
        print("Not Palindrome")


# Q53
def q53():
    n = int(input())
    d = int(input())
    count = 0
    if n == 0:
        if d == 0:
            count = 1
    while n > 0:
        if n % 10 == d:
            count += 1
        n //= 10
    print(count)


# Q54
def q54():
    n = int(input())
    last = n % 10
    same = True
    while n > 0:
        if n % 10 != last:
            same = False
        n //= 10
    if same:
        print("Yes")
    else:
        print("No")


# Q55
def q55():
    n = int(input())
    last = n % 10
    m = n // 10
    first = 0
    total = 0
    while m > 0:
        first = m % 10
        total += first
        m //= 10
    print("First and last digits sum:", first + last)
    print("Middle digits sum:", total - first)


# Q56
def q56():
    n = int(input())
    i = 1
    f = 1
    while i <= n:
        f *= i
        print(f)
        i += 1


# Q57
def q57():
    n = int(input())
    f = 1
    i = 1
    while f < n:
        i += 1
        f *= i
    if f == n:
        print("Yes")
    else:
        print("No")


# Q58
def q58():
    n = int(input())
    f = 1
    i = 1
    while f * (i + 1) <= n:
        i += 1
        f *= i
    print(f)


# Q59
def q59():
    i = 1
    while i <= 2:
        j = 1
        while j <= 3:
            print(i, j)
            j += 1
        i += 1


# Q60
def q60():
    i = 1
    while i <= 3:
        j = 1
        while j <= 2:
            print(j, end=" ")
            j += 1
        print()
        i += 1


# Q61
def q61():
    i = 1
    while i <= 3:
        j = 1
        while j <= i:
            print("*", end=" ")
            j += 1
        print()
        i += 1


# Q62
def q62():
    i = 1
    while i <= 3:
        j = i
        while j <= 3:
            print(j, end=" ")
            j += 1
        print()
        i += 1


# Q63
def q63():
    i = 1
    while i <= 3:
        j = 1
        while j <= 2:
            print(j, end=" ")
            j += 1
        print("End")
        i += 1


# Q64
def q64():
    i = 1
    while i <= 2:
        j = 1
        while j <= 2:
            print(i + j)
            j += 1
        i += 1
    print("Finished")


# Q65
def q65():
    i = 1
    while i <= 2:
        print("A", i)
        i += 1
    j = 1
    while j <= 3:
        print("B", j)
        j += 1


# Q66
def q66():
    i = 1
    j = 1
    while i <= 3:
        while j <= 2:
            print(i, j)
            j += 1
        i += 1


# Q67
def q67():
    i = 1
    while i <= 3:
        j = 1
        while j <= 2:
            print(i, end="")
            j += 1
        print()
        i += 2


# Q68
def q68():
    i = 1
    while i <= 3:
        j = 1
        while j < i:
            print(j, end=" ")
            j += 1
        print("X")
        i += 1


# Q69
def q69():
    i = 1
    while i <= 3:
        j = 1
        while j <= 4:
            if j == 3:
                break
            print(i, j)
            j += 1
        i += 1


# Q70
def q70():
    i = 1
    while i <= 2:
        j = 1
        while j <= 4:
            print(j, end=" ")
            if j == 2:
                break
            j += 1
        print("|")
        i += 1


# Q71
def q71():
    i = 1
    while i <= 2:
        j = 1
        while j <= 2:
            if j == 5:
                break
            print(i, j)
            j += 1
        i += 1


# Q72
def q72():
    i = 1
    while i <= 3:
        j = 1
        while j <= 3:
            if j == 2:
                break
            print(i, j)
            j += 1
        print("Next row")
        i += 1


# Q73
def q73():
    i = 1
    while i <= 2:
        j = 0
        while j < 4:
            j += 1
            if j == 2:
                continue
            print(i, j)
        i += 1


# Q74
def q74():
    i = 1
    while i <= 5:
        i += 1
        if i == 3:
            continue
        print(i, end=" ")


# Q75
def q75():
    i = 1
    while i <= 3:
        j = 0
        while j < 3:
            j += 1
            if j == 2:
                continue
            print(j, end=" ")
        print("Row")
        i += 1


# Q76
def q76():
    i = 1
    while i <= 3:
        j = 1
        while j <= 3:
            if j == i:
                j += 1
                continue
            print(i, j)
            j += 1
        i += 1


# Q77
def q77():
    i = 1
    while i <= 2:
        j = 0
        while j < 5:
            j += 1
            if j == 2:
                continue
            if j == 4:
                break
            print(i, j)
        i += 1


# Q78
def q78():
    i = 1
    while i <= 3:
        j = 1
        while j <= 4:
            if j == 2:
                j += 1
                continue
            if i == 3 and j == 4:
                break
            print(i * j, end=" ")
            j += 1
        print("End")
        i += 1
    print("Done")


# Q79
def q79():
    n = int(input())
    if n < 2:
        print("Not Prime")
        return
    d = 2
    prime = True
    while d * d <= n:
        if n % d == 0:
            prime = False
            break
        d += 1
    print("Prime" if prime else "Not Prime")


# Q80
def q80():
    a = int(input())
    b = int(input())
    while b != 0:
        t = a % b
        a = b
        b = t
    print(a)


# Q81
def q81():
    a = int(input())
    b = int(input())
    x = a
    y = b
    while y != 0:
        t = x % y
        x = y
        y = t
    print(a * b // x)


# Q82
def q82():
    n = int(input())
    total = 0
    d = 1
    while d < n:
        if n % d == 0:
            total += d
        d += 1
    print("Perfect" if total == n else "Not Perfect")


# Q83
def q83():
    n = int(input())
    original = n
    total = 0
    while n > 0:
        d = n % 10
        f = (1 if d <= 1 else 2 if d == 2 else 6 if d == 3 else 24 if d == 4
             else 120 if d == 5 else 720 if d == 6 else 5040 if d == 7
             else 40320 if d == 8 else 362880)
        total += f
        n //= 10
    print("Strong" if total == original and original != 0 else "Not Strong")


# Q84
def q84():
    n = int(input())
    original = n
    digits = 1 if n == 0 else int(math.log10(n)) + 1
    total = 0
    while n > 0:
        total += (n % 10) ** digits
        n //= 10
    print("Armstrong" if total == original else "Not Armstrong")


# Q85
def q85():
    n = int(input())
    if n == 0:
        print(0)
        return
    result = 0
    place = 1
    while n > 0:
        result += (n % 2) * place
        place *= 10
        n //= 2
    print(result)


# Q86
def q86():
    n = int(input())
    total = 0
    d = 1
    while d <= n:
        if n % d == 0:
            total += d
        d += 1
    print(total)


# Q87
def q87():
    n = int(input())
    i = 1
    while i <= n:
        j = 1
        while j <= i:
            put(j)
            if j < i:
                put(" ")
            j += 1
        print()
        i += 1


# Q88
def q88():
    r = int(input())
    c = int(input())
    i = 1
    while i <= r:
        j = 1
        while j <= c:
            if i == 1 or i == r or j == 1 or j == c:
                put("*")
            else:
                put(" ")
            if j < c:
                put(" ")
            j += 1
        print()
        i += 1


# Q89
def q89():
    n = int(input())
    i = 1
    while i <= n:
        j = 1
        while j <= n - i:
            put("  ")
            j += 1
        j = 1
        while j <= i:
            put("*")
            if j < i:
                put(" ")
            j += 1
        print()
        i += 1


# Q90
def q90():
    n = int(input())
    i = 1
    while i <= n:
        j = 1
        while j <= n:
            put(i * j)
            if j < n:
                put(" ")
            j += 1
        print()
        i += 1


# Q91
def q91():
    n = int(input())
    a = 0
    b = 1
    first = True
    while a <= n:
        if not first:
            put(" ")
        put(a)
        first = False
        t = a + b
        a = b
        b = t
    print()


# Q92
def q92():
    n = int(input())
    i = 2
    first = True
    while i <= n:
        j = 2
        prime = True
        while j * j <= i:
            if i % j == 0:
                prime = False
                break
            j += 1
        if prime:
            if not first:
                put(" ")
            put(i)
            first = False
        i += 1
    print()


# Q93
def q93():
    n = int(input())
    i = 0
    first = True
    while i <= n:
        t = i
        c = 1 if i == 0 else 0
        while t > 0:
            c += 1
            t //= 10
        t = i
        s = 0
        while t > 0:
            s += (t % 10) ** c
            t //= 10
        if s == i:
            if not first:
                put(" ")
            put(i)
            first = False
        i += 1
    print()


# Q94
def q94():
    n = int(input())
    i = 1
    first = True
    while i <= n:
        total = 0
        d = 1
        while d < i:
            if i % d == 0:
                total += d
            d += 1
        if total == i:
            if not first:
                put(" ")
            put(i)
            first = False
        i += 1
    print()


# Q95
def q95():
    n = int(input())
    a = 1
    while a < n - a:
        print(f"{a} + {n - a}")
        a += 1


# Q96
def q96():
    s = int(input())
    i = 10
    first = True
    while i <= 99:
        if i // 10 + i % 10 == s:
            if not first:
                put(" ")
            put(i)
            first = False
        i += 1
    print()


# Q97
def q97():
    a = int(input())
    b = int(input())
    d = 1
    first = True
    while d <= a and d <= b:
        if a % d == 0 and b % d == 0:
            if not first:
                put(" ")
            put(d)
            first = False
        d += 1
    print()


# Q98
def q98():
    n = int(input())
    a = 2
    found = False
    while a * a <= n:
        if n % a == 0:
            b = n // a
            pa = True
            j = 2
            while j * j <= a:
                if a % j == 0:
                    pa = False
                    break
                j += 1
            pb = True
            j = 2
            while j * j <= b:
                if b % j == 0:
                    pb = False
                    break
                j += 1
            if pa and pb:
                print(f"{a} * {b}")
                found = True
        a += 1
    if not found:
        print("No prime factor pair")


if __name__ == "__main__":
    fn = globals().get("q" + input().strip())
    if fn:
        fn()