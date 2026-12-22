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

console.clear();

// Map : 배열의 아이템들을 각각 다른 아이템으로 매핑할 수 있는, 변환해서 새로운 배열 생성
const nums = [1, 2, 3, 4, 5];
result = nums.map((item) => item * 2);
console.log(result);

result = nums.map((item) => {
  if (item % 2 === 0) {
    return item * 2;
  } else {
    return item;
  }
});

console.log(result);

// Flatmap : map 으로 아이템 치환 후, 개별 아이템에 대해 중첩된 배열을 펴서 새로운 배열로 변환
result = nums.map((item) => [1, 2]);
console.log(result);

result = nums.flatMap((item) => [1, 2]);
console.log(result);

result = ['dream', 'coding'].map((text) => text.split(''));
console.log(result);

result = ['dream', 'coding'].flatMap((text) => text.split(''));
console.log(result);

// Sort : 배열 아이템 정렬
// 개별 아이템을 문자열로 인식하여 오름차순으로 요소 정렬, 기존 배열 변경
const texts = ['hi', 'abc'];
texts.sort();
console.log(texts);

// 숫자를 문자열로 인식해 오름차순 정렬
const numbers = [0, 5, 4, 2, 1, 10];
numbers.sort();
console.log(numbers);

// 만약 문자열 기준 오름차순 정렬이 아닌 원하는 정렬 조건을 적용하고 싶다면 콜백함수 사용
// < 0 : a < b // 오름 차순
// > 0 : a > b // 내림 차순
// = 0 : a=b
numbers.sort((a, b) => a - b);
console.log(numbers);

// reduce 배열의 요소들을 접어서 값을 하나로 변환
// sum 하나의 값 , value 개별 item , 0 : sum 초기값
result = [1, 2, 3, 4, 5].reduce((sum, value) => (sum += value), 0);
console.log(result);
