from PIL import Image
im=Image.open(r"C:\Users\Mihail\team-lampochka-project\.tmp-form\final-full.png").convert("RGB")
W,H=im.size
# find card horizontal extent on title row
def runs_bg_row(y):
    row=[im.getpixel((x,y)) for x in range(W)]
    def isbg(p): return abs(p[0]-238)<=6 and abs(p[1]-237)<=6 and abs(p[2]-252)<=6
    res=[];start=None
    for x,p in enumerate(row):
        if not isbg(p) and start is None: start=x
        if isbg(p) and start is not None:
            if x-start>5: res.append((start,x-1))
            start=None
    if start is not None: res.append((start,W-1))
    return res
for y in [10,50,200,300,500,1000,1800,3000,7000,8000,10000]:
    print(y, runs_bg_row(y)[:6])
# rows that contain any non-bg in central x range 300..2100, and percentage
def isbg(p): return abs(p[0]-238)<=6 and abs(p[1]-237)<=6 and abs(p[2]-252)<=6
nonbg_rows=[]
for y in range(H):
    n=0
    for x in range(280,2121,5):
        if not isbg(im.getpixel((x,y))): n+=1
    nonbg_rows.append(n)
# print spans where n>40, separating small gaps <=10 rows
spans=[]; start=None
for y,n in enumerate(nonbg_rows):
    if n>40 and start is None: start=y
    if n<=40 and start is not None:
        spans.append([start,y-1]); start=None
if start is not None: spans.append([start,H-1])
merged=[]
for s in spans:
    if merged and s[0]-merged[-1][1] <= 20:
        merged[-1][1]=s[1]
    else:
        merged.append(s[:])
print('content spans (merged <=20 gaps):')
for s in merged: print(s, 'height', s[1]-s[0]+1)
