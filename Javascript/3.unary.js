// Unary Operators
// + , - , !(부정)

let a = 5;

a = -a; // a= -1 * 5;
console.log(a);

a = -a;
console.log(a);

a = +a;
console.log(a);

a = -a;
a = +a;
console.log(a);

let boolean = true;

console.log(boolean);
console.log(!boolean);
console.log(!!boolean);

// + 숫자가 아닌 타입들을 숫자로 변환할 때의 값
console.log(+false); //0
console.log(+null); // 0
console.log(+''); //0
console.log(+true); //1
console.log(+'text'); // NaN // 문자열은 숫자로 변환 불가
console.log(+undefined); // NaN // undefined 는 숫자로 변환 불가
