from number_tools import basic, advanced

n = int(input("Enter a number: "))

print()
print("Even:", basic.is_even(n))
print("Odd:", basic.is_odd(n))
print("Square:", basic.find_square(n))
print("Factorial:", advanced.find_factorial(n))
print("Prime:", advanced.is_prime(n))