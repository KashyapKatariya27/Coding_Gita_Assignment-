## Q1
def show_details(name, age):
    print("Name:", name)
    print("Age:", age)

show_details("Riya", 19)
show_details("Aman", 20)

## Q2
def calculate_sum(a, b):
    return a + b

answer = calculate_sum(12, 8)
print("Answer:", answer)
print(calculate_sum(5, 7))

## Q3
def multiply(a, b):
    result = a * b
    return result

multiply(4, 5)
print("Function completed")

## Q4
def square(number):
    return number * number

result = square(5)
final_result = result + 10
print(result)
print(final_result)

## Q5
def calculate(number):
    return number + 5, number * 2

first, second = calculate(10)
print(first)
print(second)
print(first + second)

## Q6
def get_price(price, quantity):
    return price * quantity

bill_1 = get_price(50, 3)
bill_2 = get_price(20, 4)
print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Total:", bill_1 + bill_2)

## Q7
def add(a, b):
    return a + b

def double(number):
    return number * 2

answer = double(add(5, 3))
print(answer)

## Q8
def rectangle(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter

a, p = rectangle(6, 4)
print("Area:", a)
print("Perimeter:", p)

## Q9
def get_discount(price):
    return price * 10 / 100

discount = get_discount(500)
final_price = 500 - discount
print("Discount:", discount)
print("Final price:", final_price)
print("Double discount:", discount * 2)

## Q10
def first_function(number):
    print(number * 2)

def second_function(number):
    return number * 2

result_1 = first_function(6)
result_2 = second_function(6)
print("First result:", result_1)
print("Second result:", result_2)

## Q11
def greet(name, message="Welcome"):
    print(message, name)

greet("Rohan")
greet("Meera", "Good Morning")

## Q12
def calculate_bill(units, rate=5):
    return units * rate

print(calculate_bill(10))
print(calculate_bill(10, 8))
print(calculate_bill(5))

## Q13
def calculate_salary(basic, bonus=1000, deduction=500):
    return basic + bonus - deduction

print(calculate_salary(20000))
print(calculate_salary(20000, 3000))
print(calculate_salary(20000, 3000, 1000))

## Q14
def calculate_total(price, quantity=2):
    total = price * quantity
    return total

amount = calculate_total(150)
print(amount)
amount = calculate_total(150, 4)
print(amount)

## Q15
def make_message(name, course="Python", institute="ABC College"):
    return name + " is learning " + course + " at " + institute

print(make_message("Asha"))
print(make_message("Kabir", "Java"))
print(make_message("Neha", "C++", "XYZ Institute"))

## Q16
def student(name, age, course):
    print(name)
    print(age)
    print(course)

student(age=18, course="B.Tech", name="Arjun")

## Q17
def calculate(a, b, c):
    return a + b * c

print(calculate(c=4, a=2, b=3))
print(calculate(b=5, c=2, a=10))

## Q18
def calculate_amount(price, quantity, discount):
    total = price * quantity
    return total - discount

amount = calculate_amount(discount=50, quantity=3, price=200)
print("Payable amount:", amount)

## Q19
def order(item, quantity=1, price=100):
    return quantity * price

print(order("Pen"))
print(order("Notebook", 3))
print(order("Bag", 2, 500))

## Q20
def introduce(name, age, city):
    print(name, "is", age, "years old and lives in", city)

introduce("Rahul", city="Ahmedabad", age=19)

## Q21
def calculate_sum(a, b):
    return a + b

num_1 = int(input("Enter first number: "))
num_2 = int(input("Enter second number: "))
result = calculate_sum(num_1, num_2)
print("Sum:", result)

## Q22
def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(50, 4)
print("Total:", total)

## Q23
def calculate_square(number):
    return number * number

result = calculate_square(6)
print("Square:", result)

## Q24
def calculate_price(price, quantity=1):
    return price * quantity

print(calculate_price(100))
print(calculate_price(100, 3))

## Q25
def calculate_total(price, quantity):
    return price * quantity

result = calculate_total(price=80, quantity=5)
print("Total:", result)

## Q26
def display_student(name, age, course):
    print("Name:", name)
    print("Age:", age)
    print("Course:", course)

display_student("Riya", 19, course="B.Tech")

## Q27
def calculate_bill(amount, tax=5):
    tax_amount = amount * tax / 100
    return amount + tax_amount

print("Bill:", calculate_bill(1000))

## Q28
def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    return price - discount_amount

price = 1000
discount = 10
result = calculate_final_price(price, discount)
print("Final price:", result)

## Q29
def calculate_delivery(amount, delivery_charge=40):
    return amount + delivery_charge

total = calculate_delivery(amount=500, delivery_charge=60)
print("Final amount:", total)

## Q30
def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average

total, average = calculate_marks(70, 80, 90)
print("Total:", total)
print("Average:", average)

## Q31
def calculate_bill(price, quantity):
    return price * quantity

for price, quantity in [(50, 3), (120, 2), (75, 4)]:
    print(calculate_bill(price, quantity))

## Q32
def convert_time(total_minutes):
    hours = total_minutes // 60
    minutes = total_minutes % 60
    return hours, minutes

for total_minutes in [135, 60, 245, 48]:
    hours, minutes = convert_time(total_minutes)
    print("Hours:", hours)
    print("Minutes:", minutes)

## Q33
def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average

for marks in [(70, 80, 90), (45, 55, 65), (100, 90, 80)]:
    total, average = calculate_marks(*marks)
    print("Total:", total)
    print("Average:", average)

## Q34
def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    final_price = price - discount_amount
    return discount_amount, final_price

for price, discount in [(1000, 10), (2500, 20), (800, 5)]:
    discount_amount, final_price = calculate_final_price(price, discount)
    print("Discount:", discount_amount)
    print("Final price:", final_price)

## Q35
def calculate_ticket_price(number_of_tickets, price_per_ticket=200):
    return number_of_tickets * price_per_ticket

for number_of_tickets, price_per_ticket in [(2, 200), (4, 200), (3, 250), (5, 150)]:
    if price_per_ticket == 200:
        total = calculate_ticket_price(number_of_tickets)
    else:
        total = calculate_ticket_price(number_of_tickets, price_per_ticket)
    print("Total:", total)

## Q36
def calculate_salary(basic_salary, bonus=1500, deduction=500):
    return basic_salary + bonus - deduction

print(calculate_salary(20000))
print(calculate_salary(25000, 3000))
print(calculate_salary(30000, 4000, 1000))

## Q37
def display_profile(name, age, city, course):
    print("--------- STUDENT PROFILE ---------")
    print("Name   :", name)
    print("Age    :", age)
    print("City   :", city)
    print("Course :", course)
    print("-----------------------------------")

display_profile(name="Riya", age=18, city="Ahmedabad", course="B.Tech")
display_profile(course="BCA", city="Surat", age=20, name="Aman")
display_profile(name="Neha", age=19, city="Vadodara", course="B.Sc")

## Q38
def recharge_details(customer_name, amount, validity=28, data_per_day=1.5):
    print("Customer:", customer_name)
    print("Amount:", amount)
    print("Validity:", validity, "days")
    print("Data per day:", data_per_day, "GB")

recharge_details("Rohan", 299)
recharge_details("Priya", 399, validity=56)
recharge_details("Aman", 199, data_per_day=2.0)
recharge_details(customer_name="Neha", amount=599, data_per_day=3.0, validity=84)

## Q39
def create_order(item_name, quantity, price_per_item=100, delivery_charge=40):
    item_cost = quantity * price_per_item
    final_amount = item_cost + delivery_charge
    return item_cost, final_amount

orders = [
    create_order("Pen", 5),
    create_order("Book", 2, price_per_item=150),
    create_order("Bag", 1, delivery_charge=60, price_per_item=800),
    create_order("Bottle", quantity=3, price_per_item=120, delivery_charge=30),
]
for item_cost, final_amount in orders:
    print("Item cost:", item_cost)
    print("Final amount:", final_amount)

## Q40
def calculate_course_fee(course_name, base_fee, discount=10, registration_charge=500):
    discount_amount = base_fee * discount / 100
    final_payable_fee = base_fee - discount_amount + registration_charge
    return discount_amount, final_payable_fee

courses = [
    calculate_course_fee("Python", 10000),
    calculate_course_fee("Java", 15000, discount=20),
    calculate_course_fee("Web Development", 20000, discount=15, registration_charge=1000),
    calculate_course_fee("Data Science", 25000, registration_charge=1500, discount=25),
]
for discount_amount, final_payable_fee in courses:
    print("Discount:", discount_amount)
    print("Final payable fee:", final_payable_fee)
