## Q1
greet = lambda: "Welcome to Python"
print(greet())

## Q2
square = lambda number: number * number
print(square(5))
print(square(8))
print(square(0))

## Q3
smallest = lambda a, b: a if a < b else b
print(smallest(4, 7))
print(smallest(3, 9))
print(smallest(7, 10))

## Q4
numbers = [8, 3, 6, 1, 9, 2]
print(sorted(numbers))

## Q5
word = "banana"
print(sorted(word))

## Q6
numbers = [42, 15, 31, 28, 53, 14]
print(sorted(numbers, key=lambda number: number % 10))

## Q7
words = ["elephant", "cat", "tiger", "ox", "lion"]
print(sorted(words, key=lambda word: len(word)))

## Q8
word = "hello"
result = "".join(map(lambda char: char.upper(), word))
print(result)

## Q9
numbers = [5, 12, 20, 7]
print(list(map(lambda number: number + 10, numbers)))

## Q10
numbers = [10, 20, 30, 40]
result = "-".join(map(str, numbers))
print(result)

## Q11
word = "CODE"
print("_".join(word))

## Q12
words = ["apple", "banana", "mango"]
print(list(map(lambda word: word.upper(), words)))

## Q13
words = ["cat", "elephant", "dog", "tiger"]
print(list(map(lambda word: len(word), words)))

## Q14
word = "education"
vowels = "".join(filter(lambda char: char in "aeiouAEIOU", word))
print(vowels)

## Q15
numbers = [11, 20, 15, 8, 7, 14, 9, 6]
print(list(filter(lambda number: number % 2 == 0, numbers)))

## Q16
words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]
print(list(filter(lambda word: word[0].lower() in "aeiou", words)))

## Q17
numbers = [12, 75, 50, 91, 34, 60, 49]
print(list(filter(lambda number: number > 50, numbers)))

## Q18
words = ["pen", "apple", "book", "orange", "sun", "grapes"]
print(list(filter(lambda word: len(word) > 4, words)))

## Q19
numbers = [5, 12, 8, 25, 10, 31, 7, 16]
result = ",".join(map(str, filter(lambda number: number > 10, numbers)))
print(result)

## Q20
numbers = [3, 8, 11, 14, 5, 20, 7, 22]
result = "-".join(map(str, filter(lambda number: number % 2 == 0, numbers)))
print(result)