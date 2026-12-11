import temperature as temp

c = float(input("Enter temperature in Celsius: "))
f = float(input("Enter temperature in Fahrenheit: "))

print()
print(f"{c} Celsius = {temp.celsius_to_fahrenheit(c):.2f} Fahrenheit")
print(f"{f} Fahrenheit = {temp.fahrenheit_to_celsius(f):.2f} Celsius")