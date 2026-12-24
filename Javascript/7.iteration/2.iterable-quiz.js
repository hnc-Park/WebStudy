// 객체내의 [Symbol.iterator]() 함수는 : Iterator { next() 함수는 : {value,done} 객체 리턴 } 객체 리턴
// 0 부터 10 미만의 숫자의 2배를 순회하는 이터레이터 만들기
// 0 , 2 , 4, 6 , 8 .... 18

// const multiple = {
//   [Symbol.iterator]() {
//     return {
//       i: 0,
//       next: function () {
//         return {
//           value: this.i++ * 2,
//           done: this.i === 11 ? true : false,
//         };
//       },
//     };
//   },
// };

const multiple = {
  [Symbol.iterator]: () => {
    const max = 10;
    let num = 0;
    return 
    {
        next() {
            return {value:num++*2 , done : num>max};
        }
    };
  },
};

for (const num of multiple) {
  console.log(num);
}
