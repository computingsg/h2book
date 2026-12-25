def largest(node):
    while node.right is not None:
        node = node.right
    return node


def delete(node, target):
    if node is None:
        return None                       # not in the tree
    if target < node.data:
        node.left = delete(node.left, target)
    elif target > node.data:
        node.right = delete(node.right, target)
    elif node.left is None:
        return node.right                 # no child, or right only
    elif node.right is None:
        return node.left                  # left child only
    else:
        predecessor = largest(node.left)
        node.data = predecessor.data
        node.left = delete(node.left, predecessor.data)
    return node
