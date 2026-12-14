const fruits = ['1', '2', '3', '4'];

// 배열에서 원소 참조 - indexing
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);
console.log(fruits.length);

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// 배열에 원소 추가 / 삭제 시 indexing / delete 키워드 사용은 안좋다
fruits[6] = '7';
console.log(fruits);

delete fruits[1];
console.log(fruits);
