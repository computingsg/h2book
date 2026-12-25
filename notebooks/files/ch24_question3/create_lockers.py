import sqlite3

connection = sqlite3.connect("lockers.db")
connection.execute("DROP TABLE IF EXISTS Locker;")
connection.execute("CREATE TABLE Locker(Code TEXT, Name TEXT);")
connection.executemany("INSERT INTO Locker VALUES (?, ?);", [
    ("A-07", "Mei"), ("B-12", "Farid"), ("F-30", "Priya")])
connection.commit()
connection.close()
