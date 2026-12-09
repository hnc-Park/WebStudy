const obj = {
  name: 'ellie',
  age: 20,
};

// dot notation : 코딩하는 시점에 정적으로 접근이 결정됨
console.log(obj.name);
console.log(obj.age);

// bracket notation : 실행 중 동적으로 속성에 접근하고 싶을때 사용
function getValue(obj, key) {
  return obj[key];
}

console.log(getValue(obj, 'name'));

function addKey(obj, key, value) {
  obj[key] = value;
}

addKey(obj, 'job', 'engineer');

console.log(obj);

function deleteKey(obj, key) {
  delete obj[key];
}

deleteKey(obj, 'job');

console.log(obj);
