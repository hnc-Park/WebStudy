// Number Wrapper 클래스 객체
const num1 = 123;
const num2 = new Number(123);

console.log(typeof num1);
console.log(typeof num2);

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.NaN);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);

if (num1 < Number.MAX_VALUE) {
}

if (Number.isNaN(num1)) {
}

// 지수 표기법
const num3 = 102;
console.log(num3.toExponential());

const num4 = 1234.12;
// 문자열로 변환
console.log(num4.toFixed());
console.log(num4.toString());
console.log(num4.toLocaleString('ko-KR'));

// 원하는 자릿수까지 유효하도록 반올림
console.log(num4.toPrecision(5));
console.log(num4.toPrecision(4));
console.log(num4.toPrecision(2));

if (Number.EPSILON > 0 && Number.EPSILON < 1) {
  console.log(Number.EPSILON); // 가장 작은 수 Number.Epsilon
}

const num = 0.1 + 0.2 - 0.2; // not 0.1
console.log(num);

function isEqual(original, expected) {
  return Math.abs(original - expected) < Number.EPSILON;
}
console.log(isEqual(1, 1));
console.log(isEqual(0.1, 0.1));
console.log(isEqual(num, 0.1));
