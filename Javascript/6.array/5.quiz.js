// 1. 주어진 배열 안의 딸기 아이템을 키위로 교체하는 함수 만들기
// 단 주어진 배열 수정 X
// input : ['b','s','g','s']
// output : ['b','k','g','k]

function changeItem(arr, item1, itmem2) {
  const resArr = Array.from(arr);
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === item1) {
      resArr[i] = itmem2;
    }
  }
  return resArr;
}

let input = ['b', 's', 'g', 's'];
let output = changeItem(input, 's', 'k');

console.log(output);

// 2. 배열과 특정한 요소를 전달받아, 배열안에 그 요소가 몇개나 있는지 카운트하는 함수
// input : ['b','k','g','k] , 'k'
// output : 2

let countItem = (arr, item) => {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === item) {
      count++;
    }
  }
  return count;
};

input = ['b', 'k', 'g', 'k'];

console.log(countItem(input, 'k'));

// 3. 배열1, 배열2 두 개의 배열을 전달받아 배열1 아이템 중 배열2에 존재하는 아이템만 담고있는 배열 반환
// input : ['b','k','g'] , ['b','s','g','s']
// output : ['b','g']

let contain = function (arr1, arr2) {
  const resArr = [];
  for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i])) {
      if (!resArr.includes(arr1[i])) {
        resArr.push(arr1[i]);
      }
    }
  }
  return resArr;
};

output = contain(['b', 'k', 'g'], ['b', 's', 'g', 's']);
console.log(output);
