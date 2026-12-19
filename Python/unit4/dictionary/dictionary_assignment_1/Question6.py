my_dict = {}

num = int(input("How many subjects do you want to enter? "))

for i in range(num):
    key = input(f"Enter sunject {i+1} = ")
    value = int(input(f"Enter marks {i+1} = "))
    my_dict[key] = value

for key, value in my_dict.items():
    print(key, value)
