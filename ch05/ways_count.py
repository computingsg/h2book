calls = 0

def ways(steps):
    global calls
    calls = calls + 1       # only for this experiment
    if steps <= 1:
        return 1
    return ways(steps - 1) + ways(steps - 2)

for steps in [5, 10, 15, 20]:
    calls = 0
    result = ways(steps)
    print(steps, result, calls)
