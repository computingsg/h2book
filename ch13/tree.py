class TreeNode:
    def __init__(self, data):
        self.data = data
        self.left = None
        self.right = None


def find(node, target):
    if node is None:
        return None                   # nothing here
    if node.data == target:
        return node
    found = find(node.left, target)
    if found is not None:
        return found
    return find(node.right, target)


def cut(node, target):
    if node is None or node.data == target:
        return None                   # drop this node and all below
    node.left = cut(node.left, target)
    node.right = cut(node.right, target)
    return node
