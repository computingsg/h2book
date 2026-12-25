from tree import TreeNode


class BinarySearchTree:
    def __init__(self):
        self.root = None

    def insert(self, data):
        new = TreeNode(data)
        if self.root is None:
            self.root = new
            return True
        current = self.root
        while True:
            if data == current.data:
                return False          # already in the tree
            if data < current.data:
                if current.left is None:
                    current.left = new
                    return True
                current = current.left
            else:
                if current.right is None:
                    current.right = new
                    return True
                current = current.right

    def search(self, target):
        current = self.root
        while current is not None:
            if target == current.data:
                return current
            if target < current.data:
                current = current.left
            else:
                current = current.right
        return None
