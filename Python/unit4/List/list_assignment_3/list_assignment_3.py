## Q1
n = int(input())
numbers = list(map(int, input().split()))
print("First:", numbers[0])
print("Last:", numbers[-1])


## Q2
n = int(input())
colors = input().split()
position = int(input())
print(colors[position])


## Q3
n = int(input())
foods = input().split()
print(foods[-2])


## Q4
n = int(input())
scores = list(map(int, input().split()))
position = int(input())
new_score = int(input())
scores[position] = new_score
print(scores)


## Q5
n = int(input())
numbers = list(map(int, input().split()))
print(numbers[:3])


## Q6
n = int(input())
letters = input().split()
print(letters[2:])


## Q7
n = int(input())
numbers = list(map(int, input().split()))
print(numbers[::2])


## Q8
n = int(input())
letters = input().split()
print(letters[::-1])


## Q9
n = int(input())
numbers = list(map(int, input().split()))
new_number = int(input())
numbers.append(new_number)
print(numbers)


## Q10
n1 = int(input())
list1 = list(map(int, input().split()))
n2 = int(input())
list2 = list(map(int, input().split()))
list1.extend(list2)
print(list1)


## Q11
n = int(input())
numbers = list(map(int, input().split()))
target = int(input())
print(numbers.count(target))


## Q12
n = int(input())
numbers = list(map(int, input().split()))
numbers.sort()
print(numbers)


## Q13
rows, columns = map(int, input().split())
matrix = []
for i in range(rows):
    matrix.append(list(map(int, input().split())))
print(matrix[1][0])


## Q14
rows, columns = map(int, input().split())
matrix = []
for i in range(rows):
    matrix.append(list(map(int, input().split())))
for row in matrix:
    print(sum(row))


## Q15
rows, columns = map(int, input().split())
matrix1 = []
matrix2 = []

for i in range(rows):
    matrix1.append(list(map(int, input().split())))

for i in range(rows):
    matrix2.append(list(map(int, input().split())))

for i in range(rows):
    result = []
    for j in range(columns):
        result.append(matrix1[i][j] + matrix2[i][j])
