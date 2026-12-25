class Cycle:
    def __init__(self, name, rate):
        # private in the design
        self.name = name
        self.rate = rate

    def get_name(self):
        return self.name

    def get_fee(self, hours):
        return self.rate * hours

    def describe(self):
        return f"{self.name}: ${self.get_fee(1)} for one hour"


class CargoBike(Cycle):
    def __init__(self, name, rate, max_load):
        super().__init__(name, rate)
        self.max_load = max_load

    def can_carry(self, load):
        return load <= self.max_load


class Trishaw(Cycle):
    def __init__(self, name, rate, seats):
        super().__init__(name, rate)
        self.seats = seats

    def get_seats(self):
        return self.seats

    def get_fee(self, hours):
        return super().get_fee(hours) + 15 * hours
