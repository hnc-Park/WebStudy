const map = new Map([
  ['key1', 'apple'],
  ['key2', 'banana'],
]); // key-value 배열로 아이템 선언

console.log(map);

// 사이즈
console.log(map.size);

// 키 존재 여부
console.log(map.has('key1'));
console.log(map.has('key6'));

// 순회
map.forEach((value, key) => console.log(key, value));
console.log(map.keys());
console.log(map.values());
console.log(map.entries());

// value 찾기
console.log(map.get('key1'));
console.log(map.get('key2'));
console.log(map.get('key4'));

// 추가
map.set('key3', 'kiwi');
console.log(map);

// 삭제
map.delete('key3');
console.log(map);

// 전부 삭제
map.clear();
console.log(map);

// 오브젝트와의 차이점
const key = { name: 'milk', price: 10 };
const milk = { name: 'milk', price: 10, desc: '맛있는 우유' };

const obj = {
  [key]: milk,
};

console.log(obj);

const map2 = new Map([[key, milk]]);
console.log(map2);
console.log(obj[key]);
console.log(map2[key]); // 사용 불가
console.log(map2.get(key));
