EMPTY = -1
DELETED = -2


class ProbingTable:
    def __init__(self, size):
        self.size = size
        self.keys = [EMPTY] * size
        self.values = [None] * size

    def hash(self, key):
        return key % self.size

    def find_slot(self, key):
        slot = self.hash(key)
        for i in range(self.size):
            if self.keys[slot] == key:
                return slot
            if self.keys[slot] == EMPTY:
                return -1             # it cannot be further on
            slot = (slot + 1) % self.size
        return -1

    def insert(self, key, value):
        found = self.find_slot(key)
        if found != -1:
            self.values[found] = value  # already here: update
            return True
        slot = self.hash(key)
        for i in range(self.size):
            if self.keys[slot] in [EMPTY, DELETED]:
                self.keys[slot] = key
                self.values[slot] = value
                return True
            slot = (slot + 1) % self.size
        return False                      # the table is full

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
