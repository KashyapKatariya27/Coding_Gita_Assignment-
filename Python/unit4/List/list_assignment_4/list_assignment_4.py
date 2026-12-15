# Python List Practice Assignment: 20 Beginner-Friendly Problems
# Solutions using simple loops, conditions, and basic list operations

# ==============================================================================
# Q1. Richest Customer Wealth
# ==============================================================================
print("--- Q1 ---")
accounts = [[1, 2, 3], [3, 2, 1]]

max_wealth = 0
for customer in accounts:
    total = 0
    for money in customer:
        total += money
    if total > max_wealth:
        max_wealth = total

print(max_wealth)


# ==============================================================================
# Q2. Count Matching Pairs
# ==============================================================================
print("\n--- Q2 ---")
nums = [1, 2, 3, 1, 1, 3]

pairs = 0
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            pairs += 1

print(pairs)


# ==============================================================================
# Q3. Contains Duplicate
# ==============================================================================
print("\n--- Q3 ---")
nums = [1, 2, 3, 1]

has_duplicate = False
for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            has_duplicate = True
            break
    if has_duplicate:
        break

print(has_duplicate)


# ==============================================================================
# Q4. Maximum Number of Words Found in Sentences
# ==============================================================================
print("\n--- Q4 ---")
sentences = [
    "alice and bob love practice",
    "i think so too",
    "this is great thanks very much"
]

max_words = 0
for sentence in sentences:
    words = sentence.split()
    count = len(words)
    if count > max_words:
        max_words = count

print(max_words)


# ==============================================================================
# Q5. Find the Largest Sum of Neighbouring Numbers
# ==============================================================================
print("\n--- Q5 ---")
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]

largest_sum = nums[0]
for i in range(len(nums)):
    current_sum = 0
    for j in range(i, len(nums)):
        current_sum += nums[j]
        if current_sum > largest_sum:
            largest_sum = current_sum

print(largest_sum)


# ==============================================================================
# Q6. Create a New List Using Index Values
# ==============================================================================
print("\n--- Q6 ---")
nums = [0, 2, 1, 5, 3, 4]

ans = []
for i in range(len(nums)):
    index_value = nums[i]
    ans.append(nums[index_value])

print(ans)


# ==============================================================================
# Q7. Concatenation of Array
# ==============================================================================
print("\n--- Q7 ---")
nums = [1, 2, 1]

ans = []
for num in nums:
    ans.append(num)
for num in nums:
    ans.append(num)

print(ans)


# ==============================================================================
# Q8. Running Sum of 1D Array
# ==============================================================================
print("\n--- Q8 ---")
nums = [1, 2, 3, 4]

running_sum = []
total = 0
for num in nums:
    total += num
    running_sum.append(total)

print(running_sum)


# ==============================================================================
# Q9. Move Zeroes
# ==============================================================================
print("\n--- Q9 ---")
nums = [0, 1, 0, 3, 12]

result = []
zero_count = 0

for num in nums:
    if num != 0:
        result.append(num)
    else:
        zero_count += 1

for i in range(zero_count):
    result.append(0)

print(result)


# ==============================================================================
# Q10. Remove Element
# ==============================================================================
print("\n--- Q10 ---")
nums = [3, 2, 2, 3]
val = 3

result = []
for num in nums:
    if num != val:
        result.append(num)

print(result)


# ==============================================================================
# Q11. Shuffle the Array
# ==============================================================================
print("\n--- Q11 ---")
nums = [2, 5, 1, 3, 4, 7]
n = 3

result = []
for i in range(n):
    result.append(nums[i])
    result.append(nums[i + n])

print(result)


# ==============================================================================
# Q12. Kids With the Greatest Number of Candies
# ==============================================================================
print("\n--- Q12 ---")
candies = [2, 3, 5, 1, 3]
extraCandies = 3

max_candies = candies[0]
for c in candies:
    if c > max_candies:
        max_candies = c

result = []
for c in candies:
    if c + extraCandies >= max_candies:
        result.append(True)
    else:
        result.append(False)

print(result)


# ==============================================================================
# Q13. Count Smaller Numbers
# ==============================================================================
print("\n--- Q13 ---")
nums = [8, 1, 2, 2, 3]

result = []
for i in range(len(nums)):
    smaller_count = 0
    for j in range(len(nums)):
        if nums[j] < nums[i]:
            smaller_count += 1
    result.append(smaller_count)

print(result)


# ==============================================================================
# Q14. Find Numbers with Even Number of Digits
# ==============================================================================
print("\n--- Q14 ---")
nums = [12, 345, 2, 6, 7896]

even_digit_count = 0
for num in nums:
    digits = str(num)
    if len(digits) % 2 == 0:
        even_digit_count += 1

print(even_digit_count)


# ==============================================================================
# Q15. Plus One
# ==============================================================================
print("\n--- Q15 ---")
digits = [9, 9, 9]

# Copy the list so we don't accidentally alter original if needed
ans = list(digits)
carry = 1

for i in range(len(ans) - 1, -1, -1):
    total = ans[i] + carry
    ans[i] = total % 10
    carry = total // 10

if carry == 1:
    ans.insert(0, 1)

print(ans)


# ==============================================================================
# Q16. Remove Duplicates from Sorted Array
# ==============================================================================
print("\n--- Q16 ---")
nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]

unique_nums = []
if len(nums) > 0:
    unique_nums.append(nums[0])
    for i in range(1, len(nums)):
        if nums[i] != unique_nums[-1]:
            unique_nums.append(nums[i])

print(unique_nums)


# ==============================================================================
# Q17. Merge Sorted Array
# ==============================================================================
print("\n--- Q17 ---")
nums1 = [1, 2, 3, 0, 0, 0]
m = 3
nums2 = [2, 5, 6]
n = 3

merged = []
for i in range(m):
    merged.append(nums1[i])
for j in range(n):
    merged.append(nums2[j])

merged.sort()
print(merged)


# ==============================================================================
# Q18. Make Pairs and Get the Largest Total
# ==============================================================================
print("\n--- Q18 ---")
nums = [6, 2, 6, 5, 1, 2]

sorted_nums = sorted(nums)
largest_total = 0

for i in range(0, len(sorted_nums), 2):
    largest_total += sorted_nums[i]

print(largest_total)


# ==============================================================================
# Q19. Two Sum
# ==============================================================================
print("\n--- Q19 ---")
nums = [2, 7, 11, 15]
target = 9

for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] + nums[j] == target:
            print([i, j])
            break


# ==============================================================================
# Q20. Find the Balance Position
# ==============================================================================
print("\n--- Q20 ---")
nums = [1, 7, 3, 6, 5, 6]

pivot_index = -1
for i in range(len(nums)):
    left_sum = 0
    for j in range(0, i):
        left_sum += nums[j]
        
    right_sum = 0
    for k in range(i + 1, len(nums)):
        right_sum += nums[k]
        
    if left_sum == right_sum:
        pivot_index = i
        break

print(pivot_index)