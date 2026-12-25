class StampCard:
    def __init__(self, owner):
        # private in the design
        self.owner = owner
        self.changes = []

    def get_owner(self):
        return self.owner

    def set_owner(self, owner):
        if owner == "":
            return False
        self.owner = owner
        return True

    def get_stamps(self):
        total = 0
        for change in self.changes:
            total = total + change
        return total

    def add(self, number):
        if number < 1:
            return False
        self.changes.append(number)
        return True

    def redeem(self):
        if self.get_stamps() < 10:
            return False
        self.changes.append(-10)
        return True
