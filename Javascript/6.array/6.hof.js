const fruits = ['b', 's', 'g', 's'];

// 배열을 순회하며 어떤 행동을 할때
// 고차함수 forEach (callback func(value(item),index,array){},this)
fruits.forEach(function (value, index, array) {
  console.log(value);
  console.log(index);
  console.log(array);
});

fruits.forEach((value) => console.log(value));

// function FOREACH(array, func) {
//   for (let i = 0; i < array.length; i++) {
//     func(array[i]);
//   }
// }

// 조건(콜백함수)에 맞는 아이템을 찾을때
// find : 제일 먼저 조건에 맞는 아이템을 반환
const item1 = { name: 'cup', price: 2 };
const item2 = { name: 'cookie', price: 3 };
const item3 = { name: 'onigiri', price: 1 };

const products = [item1, item2, item3, item2];

let result = products.find((item) => item.name === 'cookie');
console.log(result);

// findIndex : 제일 먼저 조건에 맞는 아이템의 인덱스를 반환
result = products.findIndex((item) => item.name === 'cookie');
console.log(result);

// 배열의 아이템들이 부분적으로 조건(콜백함수)에 맞는지 확인
result = products.some((item) => item.name === 'cookie');
console.log(result);

// 배열의 아이템들이 전부 조건(콜백함수)에 맞는지 확인
result = products.every((item) => item.name === 'cookie');
console.log(result);

// 조건에 맞는 모든 아이템들을 새로운 배열로
result = products.filter((item) => item.name === 'cookie');
console.log(result);
