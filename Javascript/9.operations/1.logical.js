// 논리연산자 Logical Operators
// && and 그리고
// || or 또는
// 단축 평가 short circuit evaluation

const obj1 = { name: 'dog' };
const obj2 = { name: 'cat', owner: 'Ellie' };

// 논리연산자가 논리 값 조건에서 사용 시 피연산자는 논리 값으로 해석되어 사용되고, 논리식의 값이 결정될때 까지 피연산자 실행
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

function makeOwner(animal) {
  if (animal.owner) {
    throw new Error('주인 있어');
  }
  animal.owner = '새로운 주인';
}

obj1.owner && changeOwner(obj1);
obj2.owner && changeOwner(obj2);
console.log(obj1);
console.log(obj2);

obj1.owner || makeOwner(obj1);
obj2.owner || makeOwner(obj2);
console.log(obj1);
console.log(obj2);

// null 또는 undefined 인 경우를 확인할때
let item1 = { price: 1 };
let item2;
let price = item1 && item1.price;
console.log(price);
price = item2 && item2.price;
console.log(price);

// 예
// 기본값 설정
// default parameter 는 인자를 전달하지 않거나 undefined 전달 시 동작
// 0,-0,null , undefined, '' 등 모든 falshy case 에 대응한 기본값을 설정 위해서는 || 연산자 사용 필요
function print(message) {
  const text = message || 'Hello';
  console.log(text);
}

print();
print(undefined);
print(null);
print(0);
