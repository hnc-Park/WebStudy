const x = 0;
const y = 0;

const coordinate = { x, y }; // {x:x,y:y} : x key 에는 변수 x의 값, y key 에는 변수 y의 값
console.log(coordinate);

function makeObj(name, age) {
  return {
    name,
    age,
  };
}
