// Spread 연산자
// 모든 Iterable 은 Spread 될 수 있다.
// 즉, 순회 가능한 객체는 그 원소를 펼칠 수 있다.
// func(...Iterable) : ... 으로 여러 매개변수를 Iterable 배열로 받아옴
// [...Iterable] : Iterable 객체의 원소로 새로운 배열로 만들 수 있다.
// { ...obj } : obj 객체의 멤버로 새로운 객체를 만들 수 있다.

function add(a, b, c) {
  return a + b + c;
}

const nums = [1, 2, 3];
console.log(add(nums[0], nums[1], nums[2]));
console.log(add(...nums)); // Same with upper

// Rest Parameters
function sum(first, second, ...nums) {
  console.log(first);
  console.log(second);
  console.log(nums);
}
sum(1, 2, 0, 1, 2, 3, 4);

// Array Concat
const fruits1 = ['a', 'k'];
const fruits2 = ['s', 'b'];
let arr = fruits1.concat(fruits2);
console.log(arr);
arr = [...fruits1, 'g', ...fruits2]; // fruits1, fruits2 의 원소 (그리고 새 원소) 로 새로운 배열 생성
console.log(arr);

// Object
// Object 는 항상 shallow copy : home object is shallow copied
const ellie = { name: 'Ellie', age: 20, home: { address: 'home' } };
const updated = {
  ...ellie,
  job: 's/w engineer',
};

console.log(ellie);
console.log(updated);
ellie.home.address = 'house';
console.log(ellie);
console.log(updated);
