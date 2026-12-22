// 동등 비교 관계 연산자 Equality Operators

// == 값이 같은지만 확인
// != 값이 다른지만 확인
// === 값과 타입이 모두 같은지 확인
// !== 값 혹은 타입이 다른지 확인

console.log(2 == 2);
console.log(2 != 2);
console.log(2 != 3);
console.log(2 == 3);
console.log(2 == '2'); // 문자열 2를 숫자 2로 변환해 값만 비교
console.log(2 === '2');
console.log(true == 1); // 숫자 1을 boolean true 로 변환해 값만 비교
console.log(true === 1);
console.log(false == 0); // 숫자 0을 boolean false 로 변환해 값만 비교
console.log(false === 0);

//console.clear();

const obj1 = {
  // 0x111
  name: 'js',
};

const obj2 = {
  // 0x112
  name: 'js',
};

console.log(obj1 == obj2);
console.log(obj1 === obj2);
console.log(obj1.name == obj2.name);
console.log(obj1.name === obj2.name);

let obj3 = obj2;

console.log(obj3 == obj2);
console.log(obj3 === obj2);
