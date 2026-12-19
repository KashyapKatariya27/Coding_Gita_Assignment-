my_dict = {}

num = int(input("How many key,value pair do you want to enter? "))

for i in range(num):
    key = input(f"Enter your {i+1} key = ")
    value = input(f"Enter your {i+1} value = ")
    my_dict[key] = value

key = input("Enter new key = ")
value = input("Enter new value = ")

my_dict[key] = value

print(my_dict)