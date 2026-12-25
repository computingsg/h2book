import socket

listener = socket.socket()
listener.bind(("127.0.0.1", 5050))
listener.listen()
print("The server is waiting")
connection, address = listener.accept()
request = connection.recv(1024).decode()
print("Request:", request)
connection.sendall(("Hello " + request).encode())
connection.close()
listener.close()
