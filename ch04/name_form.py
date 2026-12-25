def name_ok(name):
    # the rule in the tablet at the community centre
    if len(name) < 3 or len(name) > 20:
        return False
    return name.replace(" ", "").isalpha()

names = ["Arjun Nair", "Ng", "S. Nagarajan s/o Suppiah",
         "Nur Aisyah binte Abdul Rahman", "Tan Mei-Ling",
         "Siobhan O'Brien", "Suharto", "José Cruz"]
for name in names:
    print(name, name_ok(name))
