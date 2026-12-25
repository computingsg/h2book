class HashTable:
    def __init__(self, size):
        self.size = size
        self.table = [[] for i in range(size)]

    def hash(self, key):
        return key % self.size

    def insert(self, key, value):
        chain = self.table[self.hash(key)]
        for pair in chain:
            if pair[0] == key:
                pair[1] = value       # already here: update
                return
        chain.append([key, value])

    def search(self, key):
        chain = self.table[self.hash(key)]
        for pair in chain:
            if pair[0] == key:
                return pair[1]
        return None

    def delete(self, key):
        chain = self.table[self.hash(key)]
        for i in range(len(chain)):
            if chain[i][0] == key:
                chain.pop(i)
                return True
        return False
