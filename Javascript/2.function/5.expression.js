// 함수 선언문 function name() {}
// 함수 표현식 (값) const/let name = function () {} / 함수 객체의 주소값

let add = function (a, b) {
  return a + b;
};

console.log(add(1, 2));

// 화살표 함수 const/let name = () => {}

add = (a, b) => {
  return a + b;
};
console.log(add(1, 2));

// 만약 수행 코드 없이 바로 return 만 하면 {} 생략 가능

add = (a, b) => a + b;
console.log(add(1, 2));

// 함수 선언과 동시에 바로 호출 : IIFE
(function run() {
  console.log('hi');
})();

// 생성자 함수
// const object = new Funtion();
