// Symbol
// 유일한 키를 생성 가능

const map = new Map();
// const key1 = 'key'; // 같은 문자열이므로, key1 과 key2 는 서로 다른 변수지만 같게 취급됨
// const key2 = 'key';

// Symbol(값) : 심볼 생성
const key1 = Symbol('key'); // Symbol 생성 시, 같은 값이어도 key1,key2는 서로 다른 심볼
const key2 = Symbol('key');

map.set(key1, 'Hello');
console.log(map.get(key2));
console.log(key1 === key2);

// 동일한 이름으로 하나의 키를 사용하고 싶다면 Symbol.for 사용
// 전역 심벌 레지스트리 Global Symbol Registry 에 저장
const k1 = Symbol.for('key');
const k2 = Symbol.for('key');
console.log(k1 === k2);
console.log(Symbol.keyFor(k1)); // keyFor 은 전역 심벌 레지스트리에 등록된 for key 에 대해서만 그 값을 찾아줌
console.log(Symbol.keyFor(key1));

const obj = { [k1]: 'Hello', [Symbol('key')]: 1 }; // Symbol('key')는 서로 다른 심볼
console.log(obj);
console.log(obj[k1]);
console.log(obj[Symbol('key')]); // Symbol('key')는 서로 다른 심볼
