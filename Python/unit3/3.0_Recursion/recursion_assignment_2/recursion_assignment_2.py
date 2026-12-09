# Q1
def even_position_sum(n, position=1):
    if n == 0:
        return 0

    digit = n % 10

    if position % 2 == 0:
        return digit + even_position_sum(n // 10, position + 1)

    return even_position_sum(n // 10, position + 1)


print(even_position_sum(583246))


# Q2
def reverse_number(n, reversed_num=0):
    if n == 0:
        return reversed_num

    return reverse_number(n // 10, reversed_num * 10 + n % 10)


print(reverse_number(4827))


# Q3
def is_palindrome(text, left=0, right=None):
    if right is None:
        right = len(text) - 1

    if left >= right:
        return True

    if text[left] != text[right]:
        return False

    return is_palindrome(text, left + 1, right - 1)


print(is_palindrome("level"))


# Q4
def count_character(text, character):
    if text == "":
        return 0

    if text[0] == character:
        return 1 + count_character(text[1:], character)

    return count_character(text[1:], character)


print(count_character("programming", "m"))


# Q5
def gcd(a, b):
    if b == 0:
        return a

    return gcd(b, a % b)


print(gcd(48, 18))


# Q6
def is_prime(n, divisor=2):
    if n == divisor:
        return True

    if n % divisor == 0:
        return False

    if divisor * divisor > n:
        return True

    return is_prime(n, divisor + 1)


print(is_prime(29))


# Q7
def remove_character(text, character):
    if text == "":
        return ""

    if text[0] == character:
        return remove_character(text[1:], character)

    return text[0] + remove_character(text[1:], character)


print(remove_character("mississippi", "s"))


# Q8
def decimal_to_binary(n):
    if n < 2:
        return str(n)

    return decimal_to_binary(n // 2) + str(n % 2)


print(decimal_to_binary(13))


# Q9
def only_digits(text):
    if text == "":
        return True

    if text[0] < "0" or text[0] > "9":
        return False

    return only_digits(text[1:])


print(only_digits("50291"))


# Q10
def digit_sum(n):
    if n < 10:
        return n

    return digit_sum(n % 10 + digit_sum(n // 10))


print(digit_sum(9875))