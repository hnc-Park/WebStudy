// 배열의 함수들
// 배열 자체를 변경하는지, 배열은 그대로 두고 새로운 배열을 반환하는지 구분

const fruits = ['1', '2', '3'];

// object 가 배열인지 확인
console.log(Array.isArray(fruits));
console.log(Array.isArray({}));

// item 의 index 찾기
console.log(fruits.indexOf('2'));

// item 이 있는지 확인
console.log(fruits.includes('2'));

// 추가 - 제일 뒤
let length = fruits.push('4'); // 배열 자체를 변경
console.log(fruits);
console.log(length);

// 추가 - 제일 앞
length = fruits.unshift('0'); // 배열 자체를 변경
console.log(fruits);
console.log(length);

// 제거 - 제일 뒤
let lastItem = fruits.pop(); // 배열 자체를 변경
console.log(fruits);
console.log(lastItem);

// 제거 - 제일 앞
lastItem = fruits.shift(); // 배열 자체를 변경
console.log(fruits);
console.log(lastItem);

// 중간에 추가 또는 삭제
let deleted = fruits.splice(1, 1);
console.log(fruits); // 배열 자체를 변경
console.log(deleted);
deleted = fruits.splice(1, 0, '6', '7'); // 배열 자체를 변경
console.log(fruits);
console.log(deleted);

// 잘라진 새로운 배열 생성. 기존 배열 그대로 유지
let newArr = fruits.slice(0, 2);
console.log(newArr);
console.log(fruits);
newArr = fruits.slice(1);
console.log(newArr);

// 여러개의 배열 붙이기. 새 배열 생성. 기존 배열 그대로 유지
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = arr1.concat(arr2);
console.log(arr1);
console.log(arr2);
console.log(arr3);

// 배열 거꾸로. 배열 수정
const arr4 = arr3.reverse();
console.log(arr4);
console.log(arr3);

// 중첩 배열 펼치기 . 새 배열 생성
let arr = [
  [1, 2, 3],
  [4, [5, 6, [7, 8]]],
];
console.log(arr);
console.log(arr.flat()); // 1
console.log(arr.flat(3));
arr = arr.flat(3);

// 특정한 값으로 배열을 채우기 . 배열 수정
arr.fill(0);
console.log(arr);

arr.fill('s', 1, 3);
console.log(arr);

arr.fill('a', 1);
console.log(arr);

// 배열을 문자열로 합치기
let text = arr.join();
console.log(text);
text = arr.join(' | ');
console.log(text);
