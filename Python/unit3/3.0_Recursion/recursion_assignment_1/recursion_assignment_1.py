# Q1
# Output:
# 2
# 1
# Stop
# 1
# 2

# Q2
# Base case: if n == 0, return 0.
# It stops recursion because no more recursive calls are made.

# Q3
# Incorrect line: count(n + 1)
# Correct line: count(n - 1)

def count(n):
    if n == 0:
        return
    count(n - 1)


# Q4
# Output: None
# Because the recursive result is not returned.

def answer(n):
    if n == 0:
        return 0
    n + answer(n - 1)

print(answer(3))


# Q5
def countdown(n):
    if n == 0:
        print("Done!")
        return

    print(n)
    countdown(n - 1)

countdown(3)
countdown(0)


# Q6
def count_up(n):
    if n == 0:
        return

    count_up(n - 1)
    print(n)

count_up(4)
count_up(0)


# Q7
def sum_to(n):
    if n == 0:
        return 0

    return n + sum_to(n - 1)

print(sum_to(5))
print(sum_to(0))


# Q8
def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))


# Q9
def digit_sum(n):
    if n == 0:
        return 0

    return (n % 10) + digit_sum(n // 10)

print(digit_sum(583))
print(digit_sum(7))
print(digit_sum(0))


# Q10
def power(base, exponent):
    if exponent == 0:
        return 1

    return base * power(base, exponent - 1)

print(power(2, 5))
print(power(9, 0))
print(power(3, 1))


# Q11
def count_digits(n):
    if n < 10:
        return 1

    return 1 + count_digits(n // 10)

print(count_digits(5382))
print(count_digits(6))
print(count_digits(0))


# Q12
def reverse_text(text):
    if text == "":
        return ""

    return reverse_text(text[1:]) + text[0]

print(reverse_text("cat"))
print(reverse_text("a"))
print(reverse_text(""))


# Q13
def fibonacci(n):
    if n == 0:
        return 0

    if n == 1:
        return 1

    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(0))
print(fibonacci(1))
print(fibonacci(6))


# Q14
def max_digit(n):
    if n < 10:
        return n

    last_digit = n % 10
    remaining_max = max_digit(n // 10)

    if last_digit > remaining_max:
        return last_digit

    return remaining_max

print(max_digit(4729))
print(max_digit(555))
print(max_digit(0))


# Q15
# mystery(0) = 0
# mystery(1) = 1
# mystery(2) = mystery(1) + mystery(0)
#            = 1 + 0 = 1
# mystery(3) = mystery(2) + mystery(1)
#            = 1 + 1 = 2
# mystery(4) = mystery(3) + mystery(2)
#            = 2 + 1 = 3
#
# mystery(4) returns 3.


# Q16
def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(0))
print(factorial(4))


# Q17
def stop_at_zero(n):
    if n == 0:
        return

    print(n)
    stop_at_zero(n - 1)

stop_at_zero(5)


# Q18
# Too many nested recursive calls can cause a RecursionError.
# A loop is better for very large counting tasks because it does not create many nested function calls.