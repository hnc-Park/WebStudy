// 논리연산자 Logical Operators
// && and 그리고
// || or 또는
// 단축 평가 short circuit evaluation

const obj1 = { name: 'dog' };
const obj2 = { name: 'cat', owner: 'Ellie' };

// 논리연산자가 논리 값 조건에서 사용 시 피연산자는 논리 값으로 해석되어 사용됨
if (obj1 && obj2) {
  console.log('둘다 true');
}

if (obj1 || obj2) {
  console.log('둘다 true');
}

// 논리 연산자를 대입문에 사용 시, 그 결과를 결정하는 피연산자가 리턴됨
let result = obj1 && obj2;
console.log(result);

result = obj1 || obj2;
console.log(result);

// 예

function changeOwner(animal) {
  if (!animal.owner) {
    throw new Error('주인 없어');
  }
  animal.owner = '바뀐 주인';
}


