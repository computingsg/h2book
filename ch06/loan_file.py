def load(filename):
    loans = []
    with open(filename, "r") as file:
        for line in file:
            title, name, days = line.strip().split(",")
            loans.append([title, name, int(days)])
    return loans


def save(filename, loans):
    with open(filename, "w") as file:
        for title, name, days in loans:
            file.write(f"{title},{name},{days}\n")
