titles = ["Matrix", "The Odyssey", "Kunfu Panda", "Upin & Ipin"]
for number, title in enumerate(titles, start=1):
    print(f"{number}. {title}")

post = [{"title": "Matrix", "views": 999}, {"title": "The Odyssey", "views": 50}, {"title": "Kunfu Panda", "views": 25}, {"title": "Upin & Ipin", "views": 132}]
popular = [p["title"].upper() for p in post if p["views"] >= 100]
print(popular)

attempt = 0
while attempt < 3:
    attempt += 1
    print(f"Attempt {attempt}")

views = [999, 50, 25, 132]
total = 0
for value in views:
    total += value
print(total)
for value in views:
    if value == 50:
        print("Unviewed")
        break

