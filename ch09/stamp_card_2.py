class StampCard:
    def __init__(self, owner):
        self.__owner = owner
        self.__changes = []

    def get_owner(self):
        return self.__owner

    def set_owner(self, owner):
        if owner == "":
            return False
        self.__owner = owner
        return True

    def get_stamps(self):
        total = 0
        for change in self.__changes:
            total = total + change
        return total

    def add(self, number):
        if number < 1:
            return False
        self.__changes.append(number)
        return True

    def redeem(self):
        if self.get_stamps() < 10:
            return False
        self.__changes.append(-10)
        return True
