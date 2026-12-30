// Set

const s = new Set(); // 비어있는 Set
const set = new Set([1, 2, 3]); // 배열로 초기화
console.log(set);
console.log(s);

// 사이즈 확인
console.log(set.size);

// 존재하는지 확인
console.log(set.has(2));
console.log(set.has(6));

// 순회, 고차함수 이용
set.forEach((item) => console.log(item));
for (const value of set.values()) {
  console.log(value);
}

// 추가
set.add(6);
console.log(set);
set.add(6); // 중복 아이템은 무시
console.log(set);

// 삭제
set.delete(6);
console.log(set);

// 전부 삭제
set.clear();
console.log(set);

// object set
const obj1 = { name: 'apple', price: 8 };
const obj2 = { name: 'banana', price: 5 };
const objs = new Set([obj1, obj2]);
console.log(objs);

// Quiz
obj1.price = 10;
objs.add(obj1); // obj1 은 객체로, shallow copy
console.log(objs);

// Quiz
const obj3 = { name: 'banana', price: 5 };
objs.add(obj3); // obj3 은 obj2 와는 별개의 객체 
console.log(objs);
obj3.price = 8;
console.log(objs);
