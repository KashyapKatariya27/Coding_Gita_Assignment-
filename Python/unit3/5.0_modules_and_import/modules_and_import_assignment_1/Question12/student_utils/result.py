def check_pass(m1, m2, m3):
    if m1 >= 33 and m2 >= 33 and m3 >= 33:
        return "Pass"
    return "Fail"

def calculate_grade(percentage):
    if percentage >= 90:
        return "A+"
    elif percentage >= 75:
        return "A"
    elif percentage >= 60:
        return "B"
    elif percentage >= 40:
        return "C"
    else:
        return "F"