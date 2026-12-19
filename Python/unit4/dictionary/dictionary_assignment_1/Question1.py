num = int(input("How many key,value pair do you want to enter? "))
my_dict={}

for i in range(num):
    key=input(f"enter your {i+1} key = ")
    value=input(f"Enter your {i+1} value= ")
    my_dict[key]=value
print(my_dict)