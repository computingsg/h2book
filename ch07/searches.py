def linear_search(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1


def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1             # look in the right half
        else:
            high = mid - 1            # look in the left half
    return -1


def binary_recursive(items, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return binary_recursive(items, target, mid + 1, high)
    return binary_recursive(items, target, low, mid - 1)
