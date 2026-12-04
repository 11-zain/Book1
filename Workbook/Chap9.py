def parse_count(text):
    try:
        return int(text)
    except ValueError:
        return None

print(parse_count("25"))
print(parse_count("twenty_five"))
print(parse_count("0"))
print(parse_count("-1"))
print(parse_count("abc"))

def clean_title(text):
    title = text.strip()
    if not title:
        raise ValueError("Need title")
    return title

try:
    clean_title("  ")
except ValueError as error:
    print(error)

def allowed_size(size):
    return 0 < size <= 10 * 1024 * 1024

assert not allowed_size(0)
assert allowed_size(10 * 1024 * 1024)
assert not allowed_size(10 * 1024 *1024 + 1)
print("3 checks passed")

raw = "  JomCode  "
cleaned = raw.strip()
print(cleaned)
print(repr(raw), len(raw))
print(repr(cleaned), len(cleaned))
assert len(cleaned) == 7

