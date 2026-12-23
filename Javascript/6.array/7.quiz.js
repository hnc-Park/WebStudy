// 1. 주어진 배열 안의 딸기 아이템을 키위로 교체하는 함수 만들기
// 단 주어진 배열 수정 X
// input : ['b','s','g','s']
// output : ['b','k','g','k]

let input = ['b', 's', 'g', 's'];

function replace(array, from, to) {
  return array.map((item) => (item === from ? to : item));
}

const result = replace(input, 's', 'k');

console.log(result);

// 2. 배열과 특정한 요소를 전달받아, 배열안에 그 요소가 몇개나 있는지 카운트하는 함수
// input : ['b','k','g','k] , 'k'
// output : 2

input = ['b', 'k', 'g', 'k'];

function count(array, item) {
  //   return array.reduce((count, value) => {
  //     if (value === item) {
  //       count++;
  //     }
  //     return count;
  //   }, 0);

  return array.filter((value) => value === item).length;
}

console.log(count(input, 'k'));

console.clear();
//

// 3. 배열1, 배열2 두 개의 배열을 전달받아 배열1 아이템 중 배열2에 존재하는 아이템만 담고있는 배열 반환
// input : ['b','k','g'] , ['b','s','g','s']
// output : ['b','g']

function common(arr1, arr2) {
  return arr1.filter((item) => arr2.includes(item));
}

input1 = ['b', 'k', 'g'];
input2 = ['b', 's', 'g', 's'];

console.log(common(input1, input2));

// 4.
// 5이상(보다 큰)의 숫자들의 평균
const nums = [3, 16, 5, 25, 4, 34, 21];

function getAvg(nums)
{
  let avg = 0;
  nums.reduce((su))
}

let sum = 0;
let avg = 0;
nums.forEach((item) => {
  if (item >= 5) {
    sum += item;
  }
});

avg = sum / nums.length;
console.log(avg);
