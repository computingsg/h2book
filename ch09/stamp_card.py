class StampCard:
    def __init__(self, owner):
        self.__owner = owner
        self.__stamps = 0

    def get_owner(self):
        return self.__owner

    def set_owner(self, owner):
        if owner == "":
            return False
        self.__owner = owner
        return True

    def get_stamps(self):
        return self.__stamps

    def add(self, number):
        if number < 1:
            return False
        self.__stamps = self.__stamps + number
        return True

    def redeem(self):
        if self.__stamps < 10:
            return False
        self.__stamps = self.__stamps - 10
        return True
