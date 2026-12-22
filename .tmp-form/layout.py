from PIL import Image
from collections import Counter
im=Image.open(r"C:\Users\Mihail\team-lampochka-project\.tmp-form\final-full.png").convert("RGB")
W,H=im.size
print(W,H)
for p in [(5,5),(1200,5),(1200,200),(1200,400),(1200,700),(1200,1200),(1200,2400),(10,500),(300,500),(1200,6000),(1200,8000),(1200,10000)]:
    print(p, im.getpixel(p))
# count common colors
small=im.resize((240,1110))
c=Counter(small.getdata())
print(c.most_common(8))
# find purple-ish rows in central region x=250..2150
rows=[]
for y in range(H):
    purple=0; white=0; n=0
    for x in range(250,2151,10):
        r,g,b=im.getpixel((x,y))
        n+=1
        if b>150 and r<160 and g<140:  # purple header
            purple+=1
        if r>245 and g>245 and b>245:
            white+=1
    rows.append((purple/n, white/n))
# group rows where purple fraction >0.5
runs=[]; start=None
for y,(p,w) in enumerate(rows):
    if p>0.5 and start is None: start=y
    if p<=0.5 and start is not None:
        if y-start>3: runs.append((start,y-1))
        start=None
if start is not None: runs.append((start,H-1))
print('purple runs', runs)
# group large white-run gaps? Print approximate boundaries where central region goes from white-ish to not
# find runs where white fraction >0.5
wruns=[]; start=None
for y,(p,w) in enumerate(rows):
    if w>0.5 and start is None: start=y
    if w<=0.5 and start is not None:
        if y-start>10: wruns.append((start,y-1))
        start=None
if start is not None: wruns.append((start,H-1))
print('white runs count', len(wruns))
print(wruns)
