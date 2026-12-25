from probe_table import ProbingTable


class QuadraticTable(ProbingTable):
    def probe(self, key, i):
        return (self.hash(key) + i * i) % self.size


class DoubleHashTable(ProbingTable):
    def step(self, key):
        # from 1 to 7, never 0: the size must be a prime above 7
        return 7 - key % 7

    def probe(self, key, i):
        return (self.hash(key) + i * self.step(key)) % self.size
