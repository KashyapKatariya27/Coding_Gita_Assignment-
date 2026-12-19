my_dict = {}

num = int(input("How many departments do you want to enter? "))

for i in range(num):
    department = input(f"Enter department {i+1} = ")

    employess = []

    total = int(input("How many employess? "))

    for j in range(total):
        name = input("Enter employe name = ")
        employess.append(name)

    my_dict[department] = employess

new_dict = {}

for department, employess in my_dict.items():
    for employee in employess:

        if employee in new_dict:
            new_dict[employee] = new_dict[employee] + " , " + department
        else:
            new_dict[employee] = department

names = list(new_dict.keys())
names.sort()

for name in names:
    print(name + ": " + new_dict[name])
