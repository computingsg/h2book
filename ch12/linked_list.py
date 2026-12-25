# Programmer: ComputingSG
# Date: 25 December 2026
# Description: a linear linked list made of nodes


class Node:
    def __init__(self, data):
        self.data = data
        self.next = None              # no next node yet


class LinkedList:
    def __init__(self):
        self.head = None              # an empty list

    def display(self):
        current = self.head
        while current is not None:
            print(current.data, end=" -> ")
            current = current.next    # follow the pointer
        print("None")

    def search(self, target):
        current = self.head
        while current is not None:
            if current.data == target:
                return current        # the node, not just True
            current = current.next
        return None

    def edit(self, old, new):
        node = self.search(old)
        if node is None:
            return False
        node.data = new
        return True

    def insert_front(self, data):
        new = Node(data)
        new.next = self.head
        self.head = new

    def insert_after(self, target, data):
        previous = self.search(target)
        if previous is None:
            return False
        new = Node(data)
        new.next = previous.next      # 1. join to the rest
        previous.next = new           # 2. link from before
        return True

    def insert_in_order(self, data):
        if self.head is None or data < self.head.data:
            self.insert_front(data)
            return
        previous = self.head
        while (previous.next is not None
               and previous.next.data < data):
            previous = previous.next
        new = Node(data)
        new.next = previous.next
        previous.next = new

    def delete(self, target):
        if self.head is None:
            return False              # nothing to delete
        if self.head.data == target:
            self.head = self.head.next
            return True
        previous = self.head
        while (previous.next is not None
               and previous.next.data != target):
            previous = previous.next
        if previous.next is None:
            return False              # not found
        previous.next = previous.next.next
        return True
