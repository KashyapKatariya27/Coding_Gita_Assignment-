#Q1
def display_welcome():
    print("================================")
    print("   Welcome to Python Programming")
    print("       Let's learn Functions!")
    print("================================")


display_welcome()
display_welcome()
display_welcome()


#Q2

def display_student_card(name, age, course):
    print("+--------------------------------+")
    print("|         STUDENT CARD           |")
    print("+--------------------------------+")
    print(f"| Name  : {name:<23}|")
    print(f"| Age   : {age:<23}|")
    print(f"| Course: {course:<23}|")
    print("+--------------------------------+")


display_student_card("Rahul", 18, "B.Tech")
display_student_card("Priya", 19, "BCA")
display_student_card("Aman", 20, "B.Sc")


#Q3
def calculate_square(number):
    print("Square:", number * number)


def calculate_cube(number):
    print("Cube:", number * number * number)


def calculate_double(number):
    print("Double:", number * 2)


calculate_square(4)
calculate_cube(4)
calculate_double(4)


#Q4
def calculate_simple_interest(principal, rate, time):
    simple_interest = principal * rate * time / 100
    total_amount = principal + simple_interest
    print("Principal:", principal)
    print("Rate:", str(rate) + "%")
    print("Time:", str(time) + " years")
    print("Simple Interest:", simple_interest)
    print("Total Amount:", total_amount)


calculate_simple_interest(5000, 5, 2)


#Q5
def check_even_odd(number):
    if number % 2 == 0:
        print(number, "is an Even number.")
    else:
        print(number, "is an Odd number.")


check_even_odd(12)
check_even_odd(7)


#Q6
def find_largest(number_1, number_2):
    if number_1 >= number_2:
        return number_1
    return number_2


result = find_largest(25, 40)
print("Largest number:", result)


#Q7

def celsius_to_fahrenheit(celsius):
    return (9 / 5) * celsius + 32


def fahrenheit_to_celsius(fahrenheit):
    return (5 / 9) * (fahrenheit - 32)


fahrenheit = celsius_to_fahrenheit(0)
print(fahrenheit)
celsius = fahrenheit_to_celsius(98.6)
print(celsius)


#Q8
def calculate_sum_1(a, b):
    print(a + b)


def calculate_sum_2(a, b):
    return a + b


result_1 = calculate_sum_1(10, 20)
result_2 = calculate_sum_2(10, 20)
print("Result from first function:", result_1)
print("Result from second function:", result_2)


#Q9
def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
    total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
    percentage = total / 5
    return total, percentage


total, percentage = calculate_result(75, 80, 65, 90, 70)
print("Total Marks:", total)
print("Percentage:", str(percentage) + "%")


#Q10
def rectangle_details(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter


area, perimeter = rectangle_details(10, 5)
print("Area:", area)
print("Perimeter:", perimeter)


#Q11
def greet_user(name, message="Welcome to Python!"):
    print("Hello", name + "!")
    print(message)
    print()


greet_user("Rahul", "Good Morning!")
greet_user("Priya")
greet_user("Aman", message="Keep Learning!")
greet_user("Neha")


#Q12
def calculate_electricity_bill(units, rate=7):
    return units * rate


bill_1 = calculate_electricity_bill(100)
bill_2 = calculate_electricity_bill(100, 8)
bill_3 = calculate_electricity_bill(rate=6, units=100)
print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Bill 3:", bill_3)


#Q13
def calculate_salary(basic_salary, bonus=2000, deduction=500):
    return basic_salary + bonus - deduction


print(calculate_salary(25000))
print(calculate_salary(25000, 3000))
print(calculate_salary(25000, 3000, 1000))
print(calculate_salary(basic_salary=25000, deduction=800, bonus=4000))


#Q14
def count_digits(number):
    number = abs(number)
    if number == 0:
        return 1
    count = 0
    while number > 0:
        count += 1
        number //= 10
    return count


count = count_digits(4826)
print("Total digits:", count)


## Q15
def sum_of_digits(number):
    number = abs(number)
    total = 0
    while number > 0:
        total += number % 10
        number //= 10
    return total


result = sum_of_digits(482)
print("Sum of digits:", result)


## Q16
def reverse_number(number):
    sign = -1 if number < 0 else 1
    number = abs(number)
    reversed_number = 0
    while number > 0:
        digit = number % 10
        reversed_number = reversed_number * 10 + digit
        number //= 10
    return sign * reversed_number


result = reverse_number(4826)
print("Reversed number:", result)


## Q17
def is_palindrome(number):
    if number < 0:
        return False
    original_number = number
    reversed_number = 0
    while number > 0:
        digit = number % 10
        reversed_number = reversed_number * 10 + digit
        number //= 10
    return original_number == reversed_number


result = is_palindrome(121)
print(result)


## Q18
def is_prime(number):
    if number <= 1:
        return False
    divisor = 2
    while divisor * divisor <= number:
        if number % divisor == 0:
            return False
        divisor += 1
    return True


result = is_prime(17)
print(result)


## Q19
def display_primes(start, end):
    number = start
    prime_count = 0
    prime_output = ""
    while number <= end:
        if number > 1:
            divisor = 2
            is_number_prime = True
            while divisor * divisor <= number:
                if number % divisor == 0:
                    is_number_prime = False
                    break
                divisor += 1
            if is_number_prime:
                if prime_count > 0:
                    prime_output += " "
                prime_output += str(number)
                prime_count += 1
        number += 1
    if prime_count == 0:
        print("Prime numbers: No prime numbers")
    else:
        print("Prime numbers:", prime_output)
    print("Total prime numbers:", prime_count)


display_primes(10, 30)


## Q20
def display_student_report(name, mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    percentage = total / 3
    if percentage >= 40:
        result = "PASS"
    else:
        result = "FAIL"
    print("================================")
    print("         STUDENT REPORT")
    print("================================")
    print("Name       :", name)
    print("Subject 1  :", mark_1)
    print("Subject 2  :", mark_2)
    print("Subject 3  :", mark_3)
    print("--------------------------------")
    print("Total      :", total, "/ 300")
    print(f"Percentage : {percentage:.2f}%")
    print("Result     :", result)
    print("================================")


display_student_report("Rahul", 75, 80, 65)
display_student_report("Priya", 35, 45, 40)
display_student_report("Aman", 20, 30, 25)
