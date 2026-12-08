// 함수 내부에서 외부로부터 전달받은 인자의 값을 변경하는 것은 금지
// 외부 인자의 상태 변경이 필요한 경우, 새로운 상태 ( 오브젝트 ,값 ) 을 만들어서 반환해야 함
// 원시값 : 값에 의한 복사
// 객체값 : 참조에 의한 복사 (메모리 주소)

function display(num) {
  num = 5; // num 지역 변수 값 변경 : 권장 X
  console.log(num);
}

const value = 4;
console.log(value);
display(value);
console.log(value);

function displayObj(obj) {
  obj.name = 'Bob'; // 함수 내부에서 외부 객체 상태 변경 X
  console.log(obj);
}

const ellie = { name: 'Ellie' };
console.log(ellie);
displayObj(ellie);
console.log(ellie);

function changeName(obj) {
  // obj 객체의 다른 멤버는 그대로 복사하면서, name 멤버 변수만 값 수정한 새로운 객체{} 생성
  return { ...obj, name: 'Bob' };
}
