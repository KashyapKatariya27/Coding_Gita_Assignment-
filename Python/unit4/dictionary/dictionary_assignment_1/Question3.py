my_dict = {}

num = int(input("How many key, value pair do you want to enter? "))

for i in range(num):
    key = input(f"Enter Your {i+1} key = ")
    value = input(f"Enter your {i+1} value = ")
    my_dict[key] = value

key = input("Enter key to update = ")
value = input("Enter value to update = ")

my_dict[key] = value

print(my_dict)