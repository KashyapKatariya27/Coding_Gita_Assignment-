## Q1
def show_number():
    number = 5
    number = number + 1
    print(number)

show_number()
show_number()

## Q2
number = 100

def show_number():
    number = 50
    print("Inside:", number)

show_number()
print("Outside:", number)

## Q3
college = "ABC College"

def display():
    print("Welcome to", college)

display()
print(college)

## Q4
# UnboundLocalError: x is treated as local throughout demo because it is assigned there.

## Q5
x = 10

def demo():
    print(x)
    local_x = 20
    print(local_x)

demo()
print(x)

## Q6
score = 15

def update_score():
    global score
    score = score + 5
    print("Inside:", score)

update_score()
print("Outside:", score)

## Q7
def first():
    value = 10
    print(value)

def second():
    value = 25
    print(value)

first()
second()
first()

## Q8
if True:
    message = "Python is easy"
print(message)

## Q9
for number in range(4):
    pass
print(number)

## Q10
number = 100
for number in range(2, 5):
    pass
print(number)

## Q11
# NameError: range(0) does not run, so count is never assigned.

## Q12
count = 1
while count <= 4:
    last_value = count * 2
    count += 1
print(last_value)

## Q13
# NameError: the while condition is false immediately, so result is never assigned.

## Q14
def calculate():
    for number in range(3):
        pass
    print(number)

calculate()

## Q15
def calculate():
    result = 25
    print(result)

calculate()
# NameError: result is local to calculate and is unavailable outside it.

## Q16
def outer():
    number = 40
    def inner():
        print(number)
    inner()

outer()

## Q17
value = 100

def outer():
    value = 50
    def inner():
        value = 20
        print("Inner:", value)
    inner()
    print("Outer:", value)

outer()
print("Global:", value)

## Q18
def outer():
    count = 5
    def inner():
        nonlocal count
        count = count + 3
        print("Inner:", count)
    inner()
    print("Outer:", count)

outer()

## Q19
def greet_student(name):
    student_name = name
    print(f"Welcome to Python, {student_name}!")

greet_student("Rahul")
greet_student("Riya")

## Q20
def add_numbers(first_number, second_number):
    print("Addition:", first_number + second_number)

def subtract_numbers(first_number, second_number):
    print("Subtraction:", first_number - second_number)

def multiply_numbers(first_number, second_number):
    print("Multiplication:", first_number * second_number)

def divide_numbers(first_number, second_number):
    print("Division:", first_number / second_number)

add_numbers(20, 5)
subtract_numbers(20, 5)
multiply_numbers(20, 5)
divide_numbers(20, 5)

## Q21
def display_result(student_name, marks):
    percentage = marks / 100 * 100
    print("Name:", student_name)
    print("Marks:", marks)
    print("Percentage:", percentage, "%")

display_result("Riya", 85)
display_result("Aman", 92)
display_result("Neha", 78)

## Q22
visitor_count = 0

def record_visit():
    global visitor_count
    visitor_count += 1
    print("Visitor count:", visitor_count)

for _ in range(5):
    record_visit()
print("Total visitors:", visitor_count)

## Q23
total_amount = 0

def add_item(price):
    global total_amount
    total_amount += price
    print("Updated total:", total_amount)

for item_price in (50, 120, 75, 200):
    add_item(item_price)
print("Final bill:", total_amount)

## Q24
def celsius_to_fahrenheit(temperature):
    converted_temperature = temperature * 9 / 5 + 32
    print(temperature, "C =", converted_temperature, "F")

def fahrenheit_to_celsius(temperature):
    converted_temperature = (temperature - 32) * 5 / 9
    print(temperature, "F =", converted_temperature, "C")

celsius_to_fahrenheit(0)
celsius_to_fahrenheit(25)
celsius_to_fahrenheit(100)
fahrenheit_to_celsius(32)
fahrenheit_to_celsius(77)

## Q25
def find_largest(first_number, second_number, third_number):
    if first_number >= second_number and first_number >= third_number:
        largest = first_number
    elif second_number >= first_number and second_number >= third_number:
        largest = second_number
    else:
        largest = third_number
    print("Largest:", largest)

find_largest(10, 25, 15)
find_largest(90, 40, 70)
find_largest(8, 8, 3)

## Q26
def calculate_salary(basic_salary):
    hra = basic_salary * 0.20
    travel_allowance = basic_salary * 0.10
    gross_salary = basic_salary + hra + travel_allowance
    print("Basic salary:", basic_salary)
    print("HRA:", hra)
    print("Travel allowance:", travel_allowance)
    print("Gross salary:", gross_salary)

calculate_salary(30000)
calculate_salary(45000)
calculate_salary(60000)

## Q27
attempt_count = 0

def record_attempt():
    global attempt_count
    attempt_count += 1
    print("Attempt:", attempt_count)

for _ in range(4):
    record_attempt()
print("Final attempt count:", attempt_count)

## Q28
def login_system():
    correct_username = "student"
    correct_password = "python123"

    def check_credentials(entered_username, entered_password):
        if entered_username == correct_username and entered_password == correct_password:
            print("Login successful")
        else:
            print("Invalid username or password")

    check_credentials("student", "python123")
    check_credentials("student", "wrong")
    check_credentials("guest", "python123")

login_system()

## Q29
def bank_account():
    balance = 5000

    def show_balance():
        print("Balance:", balance)

    show_balance()
    balance += 1500
    show_balance()

bank_account()

## Q30
def bank_account():
    balance = 5000

    def deposit(amount):
        nonlocal balance
        balance += amount
        print("Balance after deposit:", balance)

    def withdraw(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print("Balance after withdrawal:", balance)
        else:
            print("Insufficient funds")

    deposit(1000)
    withdraw(750)
    deposit(500)
    withdraw(10000)
    withdraw(1250)

bank_account()

## Q31
def analyze_student(student_name, mark_1, mark_2, mark_3):
    total = 0
    average = 0

    def calculate_total():
        nonlocal total
        total = mark_1 + mark_2 + mark_3
        print("Total:", total)

    def calculate_average():
        nonlocal average
        average = (mark_1 + mark_2 + mark_3) / 3
        print("Average:", average)

    def display_report():
        print("Student:", student_name)
        print("Report total:", total)
        print("Report average:", average)

    calculate_total()
    calculate_average()
    display_report()

analyze_student("Riya", 80, 90, 85)
analyze_student("Aman", 75, 88, 92)

## Q32
def digital_wallet():
    balance = 1000

    def add_money(amount):
        nonlocal balance
        balance += amount
        print("Added:", amount)
        show_balance()

    def spend_money(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print("Spent:", amount)
        else:
            print("Insufficient balance")
        show_balance()

    def show_balance():
        print("Wallet balance:", balance)

    show_balance()
    add_money(500)
    spend_money(200)
    add_money(300)
    spend_money(400)

digital_wallet()

## Q33
def electricity_bill(customer_name, units_consumed):
    electricity_charge = 0
    surcharge = 0

    def calculate_charge():
        nonlocal electricity_charge
        if units_consumed <= 100:
            electricity_charge = units_consumed * 2
        elif units_consumed <= 200:
            electricity_charge = 100 * 2 + (units_consumed - 100) * 3
        else:
            electricity_charge = 100 * 2 + 100 * 3 + (units_consumed - 200) * 5

    def calculate_surcharge():
        nonlocal surcharge
        surcharge = electricity_charge * 0.05

    def display_bill():
        print("Customer:", customer_name)
        print("Units:", units_consumed)
        print("Electricity charge:", electricity_charge)
        print("Surcharge:", surcharge)
        print("Final bill:", electricity_charge + surcharge)

    calculate_charge()
    calculate_surcharge()
    display_bill()

electricity_bill("Riya", 80)
electricity_bill("Aman", 150)
electricity_bill("Neha", 250)

## Q34
def place_order(customer_name, product_1, product_2, product_3):
    subtotal = 0
    discount = 0

    def calculate_subtotal():
        nonlocal subtotal
        subtotal = product_1 + product_2 + product_3

    def apply_discount():
        nonlocal discount
        if subtotal >= 1000:
            discount = subtotal * 0.10

    def print_invoice():
        print("Customer:", customer_name)
        print("Subtotal:", subtotal)
        print("Discount:", discount)
        print("Final amount:", subtotal - discount)

    calculate_subtotal()
    apply_discount()
    print_invoice()

place_order("Riya", 400, 350, 300)
place_order("Aman", 200, 250, 300)
place_order("Neha", 700, 500, 400)

## Q35
def attendance_tracker(student_name, total_classes, attended_classes):
    def mark_attendance():
        nonlocal attended_classes
        attended_classes += 1

    def calculate_percentage():
        return attended_classes / total_classes * 100

    def display_status():
        percentage = calculate_percentage()
        eligibility = "Eligible" if percentage >= 75 else "Not eligible"
        print("Student:", student_name)
        print("Attended classes:", attended_classes)
        print("Total classes:", total_classes)
        print("Attendance:", percentage, "%")
        print("Status:", eligibility)

    mark_attendance()
    mark_attendance()
    display_status()

attendance_tracker("Riya", 20, 13)
attendance_tracker("Aman", 20, 10)


