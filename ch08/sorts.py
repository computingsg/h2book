def insertion_sort(items):
    for i in range(1, len(items)):
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:
            items[j + 1] = items[j]
            j = j - 1
        items[j + 1] = current


def bubble_sort(items):
    last = len(items) - 1
    swapped = True
    while swapped:
        swapped = False
        for j in range(last):
            if items[j] > items[j + 1]:
                items[j], items[j + 1] = items[j + 1], items[j]
                swapped = True
        last = last - 1


def quicksort(items):
    if len(items) <= 1:
        return items
    pivot = items[0]
    smaller = []
    larger = []
    for item in items[1:]:
        if item < pivot:
            smaller.append(item)
        else:
            larger.append(item)
    return quicksort(smaller) + [pivot] + quicksort(larger)


def quicksort_middle(items):
    if len(items) <= 1:
        return items
    middle = (len(items) - 1) // 2
    pivot = items[middle]
    smaller = []
    larger = []
    for item in items[:middle] + items[middle + 1:]:
        if item < pivot:
            smaller.append(item)
        else:
            larger.append(item)
    return (quicksort_middle(smaller) + [pivot]
            + quicksort_middle(larger))


def partition(items, low, high):
    pivot = items[low]
    border = low
    for i in range(low + 1, high + 1):
        if items[i] < pivot:
            border = border + 1
            items[border], items[i] = items[i], items[border]
    items[low], items[border] = items[border], items[low]
    return border


def quicksort_in_place(items, low, high):
    if low < high:
        middle = partition(items, low, high)
        quicksort_in_place(items, low, middle - 1)
        quicksort_in_place(items, middle + 1, high)


def merge(left, right):
    result = []
    i = 0
    j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i = i + 1
        else:
            result.append(right[j])
            j = j + 1
    return result + left[i:] + right[j:]


def merge_sort(items):
    if len(items) <= 1:
        return items
    middle = len(items) // 2
    left = merge_sort(items[:middle])
    right = merge_sort(items[middle:])
    return merge(left, right)
