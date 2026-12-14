// 배열 생성 방법

// 크기만 지정된 비어있는 배열
let array = new Array(3);
console.log(array);

// 1,2,3 을 원소로 갖는 배열
array = new Array(1, 2, 3);
console.log(array);

// 1,2,3,4,5 를 원소로 갖는 배열
array = Array.of(1, 2, 3, 4, 5);
console.log(array);

// 배열 리터럴 [] 으로 배열 생성
const anotherArray = [1, 2, 3, 4];
console.log(anotherArray);

// 다른 배열로 배열 생성
array = Array.from(anotherArray);
console.log(array);

// 배열은 동일한 타입(메모리)의 원소를 가지고, 원소들은 연속적으로 이어져 있어야 함.
// 하지만 JS 의 배열은 원소의 연속성이 보장되지 않고, 서로 다른 타입의 원소 저장 가능
// JS 의 배열은 일반적인 배열을 흉내낸 오브젝트(객체) 의 특수한 형태이기 때문.
// 이를 보완하기 위해 타입이 정해진 타입 배열 Typed Collections 가 존재함.

// Object 로 배열 생성
// 0 Key , 1 Key : Index Key ,  length (배열 길이:배열의 속성) key 로 객체 생성
array = Array.from({ 0: '안', 1: '녕', length: 2 });
console.log(array);
