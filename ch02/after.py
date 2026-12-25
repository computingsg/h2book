# Programmer: ComputingSG
# Date: 25 December 2026
# Description: works out the money earned from old paper.
#              Each bag earns a rate for each kilogram, and
#              heavy bags earn a bonus.

RATE = 0.35         # dollars for each kilogram
BONUS = 1.50        # dollars for each heavy bag
HEAVY = 10          # kilograms

total = 0
bags = 0

weight = int(input("Weight in kg, or 0 to stop: "))
while weight != 0:
    total = total + weight * RATE
    if weight >= HEAVY:
        total = total + BONUS
    bags = bags + 1
    weight = int(input("Weight in kg, or 0 to stop: "))

print(f"{bags} bags earned ${total:.2f}")
