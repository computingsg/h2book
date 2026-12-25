import socket

connection = socket.socket()
connection.connect(("127.0.0.1", 5050))
connection.sendall("Mei".encode())
reply = connection.recv(1024).decode()
print("Reply:", reply)
connection.close()
