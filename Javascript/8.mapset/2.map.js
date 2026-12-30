const map = new Map([
  ['key1', 'apple'],
  ['key2', 'banana'],
]);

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
