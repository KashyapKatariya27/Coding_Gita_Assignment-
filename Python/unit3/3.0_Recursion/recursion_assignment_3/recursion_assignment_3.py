# Q1
def print_message(message, n):
    if n == 0:
        return

    print(message)
    print_message(message, n - 1)


print_message("Hello", 3)


# Q2
def print_even(n, current=2):
    if current > n:
        return

    print(current, end=" ")
    print_even(n, current + 2)


print_even(10)


# Q3
def sum_odd(n):
    if n <= 0:
        return 0

    if n % 2 == 1:
        return n + sum_odd(n - 2)

    return sum_odd(n - 1)


print(sum_odd(7))


# Q4
def count_digit(number, target):
    if number == 0:
        if target == 0:
            return 1
        return 0

    if number % 10 == target:
        return 1 + count_digit(number // 10, target)

    return count_digit(number // 10, target)


print(count_digit(52525, 5))


# Q5
def product_digits(number):
    if number < 10:
        return number

    return (number % 10) * product_digits(number // 10)


print(product_digits(234))


# Q6
def first_digit(number):
    if number < 10:
        return number

    return first_digit(number // 10)


print(first_digit(5837))


# Q7
def contains_digit(number, target):
    if number == 0:
        return target == 0

    if number % 10 == target:
        return True

    return contains_digit(number // 10, target)


print(contains_digit(4826, 8))


# Q8
def string_length(text):
    def count(index):
        if index == len(text):
            return 0

        return 1 + count(index + 1)

    return count(0)


print(string_length("coding"))


# Q9
def count_vowels(text, index=0):
    if index == len(text):
        return 0

    if text[index] in "aeiou":
        return 1 + count_vowels(text, index + 1)

    return count_vowels(text, index + 1)


print(count_vowels("education"))


# Q10
def is_palindrome(word):
    def check(left, right):
        if left >= right:
            return True

        if word[left] != word[right]:
            return False

        return check(left + 1, right - 1)

    return check(0, len(word) - 1)


print(is_palindrome("level"))


# BONUS
# Q1: Print Message N Times
# Base case: n == 0.
# Recursive case: print the message and call the function with n - 1.
# Recursion stops when n becomes 0.
# Without the base case, recursion continues until RecursionError.

# Q2: Sum of Odd Numbers
# Base case: n <= 0.
# Recursive case: add the odd number n and call the function with n - 2.
# Recursion stops when n becomes 0 or negative.
# Without the base case, recursion continues until RecursionError.

# Q10: Palindrome
# Base case: left >= right.
# Recursive case: compare both characters and move inward.
# Recursion stops when the middle of the word is reached.
# Without the base case, recursion continues until RecursionError.