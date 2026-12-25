class Cycle:
    def __init__(self, name, rate):
        self.__name = name
        self.__rate = rate

    def get_name(self):
        return self.__name

    def get_fee(self, hours):
        return self.__rate * hours

    def describe(self):
        return f"{self.__name}: ${self.get_fee(1)} for one hour"


class CargoBike(Cycle):
    def __init__(self, name, rate, max_load):
        super().__init__(name, rate)
        self.__max_load = max_load

    def can_carry(self, load):
        return load <= self.__max_load


class Trishaw(Cycle):
    def __init__(self, name, rate, seats):
        super().__init__(name, rate)
        self.__seats = seats

    def get_seats(self):
        return self.__seats

    def get_fee(self, hours):
        return super().get_fee(hours) + 15 * hours
