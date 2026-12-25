stock = 20
served = 0
need = int(input("Kilograms needed: "))
while need <= stock:
    stock = stock - need
    served = served + 1
    need = int(input("Kilograms needed: "))
print("Served:", served)
print("Left:", stock)
