EMPTY = -1
DELETED = -2


class ProbingTable:
    def __init__(self, size):
        self.size = size
        self.keys = [EMPTY] * size
        self.values = [None] * size

    def hash(self, key):
        return key % self.size

    def probe(self, key, i):
        return (self.hash(key) + i) % self.size

    def find_slot(self, key):
        for i in range(self.size):
            slot = self.probe(key, i)
            if self.keys[slot] == key:
                return slot
            if self.keys[slot] == EMPTY:
                return -1             # it cannot be further on
        return -1

    def insert(self, key, value):
        found = self.find_slot(key)
        if found != -1:
            self.values[found] = value  # already here: update
            return True
        for i in range(self.size):
            slot = self.probe(key, i)
            if self.keys[slot] in [EMPTY, DELETED]:
                self.keys[slot] = key
                self.values[slot] = value
                return True
        return False                  # no free slot was found

    def search(self, key):
        slot = self.find_slot(key)
        if slot == -1:
            return None
        return self.values[slot]

    def delete(self, key):
        slot = self.find_slot(key)
        if slot == -1:
            return False
        self.keys[slot] = DELETED
        self.values[slot] = None
        return True
