// Iterable 하다는 것 <=> 순회가 가능하다는 것 <=> 심볼 정의를 가진 객체 <=> 객체의 [Symbol.iterator]() 함수가 : Iterator (next 함수) 객체 리턴
// 혹은 객체 내의 특정 함수가 Iterator 를 리턴해도 순회 가능
// 순회 가능하면 for...of , spread 연산자로 해당 객체의 아이템 순회 가능

const array = [1, 2, 3];
for (const item of array) {
  console.log(item);
}

for (const item of array.entries()) {
  console.log(item);
}

const obj = { 0: 1, 1: 2 };
for (const item in obj) {
  // non iterable 객체는 for in 연산자로 key 를 순회 가능
  console.log(item);
}

const iterator = array.values();
for (const item of iterator) {
  console.log(item);
}

const iterator2 = array.values();
console.log(iterator2.next().value);
console.log(iterator2.next().value);
console.log(iterator2.next().value);
console.log(iterator2.next().done);

const iterator3 = array.values();
while (true) {
  const item = iterator3.next();
  if (item.done) break;
  console.log(item.value);
}
