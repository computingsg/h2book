with open("greetings.txt", "r", encoding="utf-8") as file:
    for line in file:
        text = line.strip()
        print(len(text), len(text.encode("utf-8")))
