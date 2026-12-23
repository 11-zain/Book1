const title = ' Hello '.trim();
let views = 0;
for (const value of [3, 7]) views += value;
const label = views >= 10 ? 'Popular' : 'New';
console.log(title, views, label);
console.log(null === undefined);

export function preview(text, limit = 5) {
     return text.trim().slice(0, limit);
}
const shout = text => text.toUpperCase();
console.log(shout(preview('Hello  World')));

const posts = [{ id: 'p1', title: 'Hello', views: 3 },
               { id: 'p2', title: 'Launch', views: 12 }];

