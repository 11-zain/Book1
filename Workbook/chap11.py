from urllib.parse import urlparse, parse_qs
url = urlparse("http://localhost:8000/posts?limit=2")
print(url.scheme, url.hostname,url.port)
print(url.path)
print(parse_qs(url.query))

operations = {"GET": "read", "POST": "create", "PUT": "replace/update", "DELETE": "remove"}
for method, intent in operations.items():
    print(method, intent)

import json
status = 201
body = '{"id": "p1", "title": "Travel Log"}'
if 200 <= status <= 300:
    post = json.loads(body)
    print(post["title"])
print(status == 204)

headers = {"Content-Type": "application/json"}
origin = "http://localhost:5173"
api_origin = "http://localhost:800"
print(headers["Content-Type"])
print(origin == api_origin)
