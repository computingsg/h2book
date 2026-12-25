x=int(input())
t=0
y=0
while x!=0:
  t=t+x*0.35
  if x>=10:t=t+1.5
  y=y+1
  x=int(input())
print(y,t)
