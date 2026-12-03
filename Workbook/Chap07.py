def preview(text,limit=3):
    return text.strip()[:limit]

print(preview (" Hello  JomCode  Bootcamp "))
print(preview(" Hello JomCode Bootcamp ",limit=10))

def clean(title, body, jom, code):
    return title.strip(), body.strip(), jom.strip(), code.strip()

title, body, jom, code = clean("Hi", "Zain", "You", "OK")
print(body)
print(code)

title = "Outside"
def label():
    title = "Inside"
    return title

print (label())
print (title)

def can_edit(user_id, author_id):
    if user_id is None:
        return False
    return user_id == author_id 

print(can_edit(None, "a"))
print(can_edit("a", "a"))


