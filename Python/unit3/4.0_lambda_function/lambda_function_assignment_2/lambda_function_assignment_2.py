## Q1
add = lambda a, b: a + b
print(add(10, 20))

## Q2
square = lambda number: number ** 2
print(square(6))

## Q3
cube = lambda number: number ** 3
print(cube(3))

## Q4
even_odd = lambda number: "Even" if number % 2 == 0 else "Odd"
print(even_odd(7))

## Q5
greater = lambda a, b: a if a > b else b
print(greater(45, 32))

## Q6
celsius_to_fahrenheit = lambda celsius: (celsius * 9 / 5) + 32
print(celsius_to_fahrenheit(25))

## Q7
string_length = lambda text: len(text)
print(string_length("Python"))

## Q8
uppercase = lambda text: text.upper()
print(uppercase("hello world"))

## Q9
last_character = lambda text: text[-1]
print(last_character("Coding"))

## Q10
final_price = lambda price, discount: price - (price * discount / 100)
print(final_price(1000, 10))