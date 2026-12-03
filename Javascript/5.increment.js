// Increment & Decrement Operators
let a = 0;
console.log(a);

a++; // a= a+1;
console.log(a);

a--; // a=a-1;
console.log(a);

console.clear();

// a++ : 필요한 연산 먼저, 그 후에 a 값 증가
// ++a : a 값 먼저 증가, 그 후에 필요한 연산 수행
a = 0;
let b = a--;
console.log(b);
console.log(a);

let c = ++a;
console.log(c);
console.log(a);
