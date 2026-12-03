titles = ["Matrix", "The Odyssey", "Kunfu Panda"]
titles.append("Upin Ipin")
print(titles[0])
print(titles[-1])
print(len(titles))
post = {"id": "p1", "title": "Matrix"}
post["title"] = "Update"
print(post["title"])
print(post.get("image_path"))
print("title" in post)
dimensions = (500, 700)
width, height = dimensions
authors = {"Ada", "Lin", "Ada", "Zain"}
print(width,height)
print(sorted(authors))