import random

def split(message, size):
    packets = []
    for start in range(0, len(message), size):
        packets.append([len(packets), message[start:start + size]])
    return packets

def join(packets):
    message = ""
    for packet in sorted(packets):
        message = message + packet[1]
    return message

random.seed(4)
packets = split("See you at the void deck!", 5)
random.shuffle(packets)    # each packet finds its own way
print(packets)
print(join(packets))
