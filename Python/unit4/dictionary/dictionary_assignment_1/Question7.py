my_dict = {}

num = int(input("How many key, value pair do you want to enter ? "))

for i in range(num):
    key = input(f"Enter your {i+1} key = ")
    value = input(f"enter your {i+1} value = ")
    my_dict[key] = value

search = input("Enter key to search = ")

if search in my_dict:
    print(my_dict[search])
else:
    print("Unknown")    