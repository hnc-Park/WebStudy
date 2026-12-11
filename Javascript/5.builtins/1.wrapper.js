// Wrapper Object
// 원시값을 필요시(.) 관련된 빌트인 객체로 변환한다.
// 필요 없으면 원시값을 그대로 원시값으로 다룬다.

const number = 123; // number 원시 타입
// number 원시 타입을 감싸는 Number 객체로 변환
console.log(number.toString());
console.log(number); // number 원시 타입

const text = 'text'; // str 원시 타입
console.log(text);
console.log(text.length); // String 객체
console.log(text.trim()); // String 객체
