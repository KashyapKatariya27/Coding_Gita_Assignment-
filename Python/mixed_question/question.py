#Question 11 
n = int(input())
elements = tuple(map(int, input().split()))
print(elements)

#Question 12 
n1 = int(input())
numbers = tuple(map(int, input().split()))
print("First elements:", numbers[0])
print("Second elements:", numbers[-1])

#Question 13 
n2 = int(input())
numbers1 = tuple(map(int, input().split()))
print(numbers1)

#Question 14 
n3 = int(input())
numbers2 = tuple(map(int, input().split()))
print("Sum: ", sum(numbers2))
print("Average: ",sum(numbers2)/len(numbers2))

#Question 15 
n4= int(input())
numbers3 = tuple(map(int, input().split()))
value = int(input())
print(numbers3.count(value))

#Question 16 
n5 = int(input("Enter a number"))
numbers4 = tuple(map(int, input().split()))
target = int(input())
print(numbers4.count(target))
c = 0
for i in numbers4:
    if i == target:
        c = c+1

print(c)        

#Question 17 
n5 = int(input())
numbers5 = tuple(map(int, input().split()))
first_three = numbers5[:3]
last_three = numbers5[-3:]
without_first_last = numbers5[1:-1]
print("First three : ", first_three)
print("Last three : ", last_three)
print("Without first and last: ", without_first_last)

#Question 18 
name = input().strip()
age = int(input().strip())
city = input().strip()
students = (name,age,city)
unpacked_name, unpacked_age , unpacked_city = students
print("name: ", unpacked_name)
print("age : ", unpacked_age)
print("city: ", unpacked_city)

#Question 19 
a = int(input().strip())
b = int(input().strip())
a, b = b, a 
print("After swapping: ")
print("a = ", a)
print("b = ", b)

#Question 20 
n6 = int(input())
numbers6 = tuple(map(int , input().split()))
print("Largest: ", max(numbers6))
print("Smallest: ", min(numbers6))

