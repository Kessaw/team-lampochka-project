import csv, json
from pathlib import Path
p = Path(r"C:\Users\Mihail\team-lampochka-project\.tmp-form\responses.csv")
with p.open(encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))
print("rows", len(rows))
print(rows[0].keys())
data = []
for r in rows:
    data.append({
        "id": r["ID"],
        "age": r["Ваш возраст"],
        "walk": r["Как часто вы гуляете пешком?"],
        "q3": r["Насколько понятно, для чего нужен сервис «шагом»?"],
        "q4": r["Насколько вам нравится оформление сайта?"],
        "q5": r["Удобно ли устроена главная страница?"],
        "q6": r["Насколько легко найти маршрут по времени, сложности или месту?"],
        "q7": r["Достаточно ли информации в карточке маршрута, чтобы решить, подходит ли он вам?"],
        "q8": r["Понятно ли, как сохранить маршрут и где потом его найти?"],
        "q9": [x.strip() for x in r["Какие экраны понравились больше всего?"].split(";") if x.strip()],
        "q10": r["Возникли ли трудности при знакомстве с сайтом?"],
        "q11": [x.strip() for x in r["Что бы вы хотели улучшить или добавить?"].split(";") if x.strip()],
        "q12": r["Насколько вероятно, что вы воспользуетесь сервисом «шагом»?"],
        "q13": r["Ваши пожелания и замечания"],
    })
Path(r"C:\Users\Mihail\team-lampochka-project\.tmp-form\responses.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print("json rows", len(data))
