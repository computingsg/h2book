class StampCard:
    def __init__(self, owner):
        # private in the design
        self.owner = owner
        self.stamps = 0

    def get_owner(self):
        return self.owner

    def set_owner(self, owner):
        if owner == "":
            return False
        self.owner = owner
        return True

    def get_stamps(self):
        return self.stamps

    def add(self, number):
        if number < 1:
            return False
        self.stamps = self.stamps + number
        return True

    def redeem(self):
        if self.stamps < 10:
            return False
        self.stamps = self.stamps - 10
        return True
