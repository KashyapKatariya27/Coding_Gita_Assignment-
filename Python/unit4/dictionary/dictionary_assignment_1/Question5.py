my_dict = {}

num = int(input("How many key,value pair do you want to enter? "))

for i in range(num):
    key = input(f"Enter your {i+1} key = ")
    value = input(f"Enter your {i+1} value = ")
    my_dict[key] = value

remove = input("Enter key to remove = ")

del my_dict[remove]

print(my_dict)