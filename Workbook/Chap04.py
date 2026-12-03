title = "  Hello  ".strip()
valid = 1 <= len(title) <= 90
if valid:
    print("Betul")
else:
    print("Salah")
views = 25
if views == 0:
    label = "New"
elif views < 100:
    label = "growing"
else:
    label = "fofular"
print(label)
signed_in = True
user_id = "user-a"
author_id = "user-b"
can_edit = signed_in and user_id == author_id
print(can_edit)
print(not signed_in)
image_path = None
if image_path is None:
    print("Alamak")
title = ""
if not title:
    print("Blank title")
print(image_path == title)