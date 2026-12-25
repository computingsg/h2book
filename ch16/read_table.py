# Reads a CSV file into a list of dictionaries, for Lab 16

def read_table(filename):
    with open(filename, "r", encoding="utf-8") as file:
        fields = file.readline().strip().split(",")
        records = []
        for line in file:
            values = line.strip().split(",")
            record = {}
            for i in range(len(fields)):
                record[fields[i]] = values[i]
            records.append(record)
    return records

loans = read_table("loans_flat.txt")
print(loans[0])
