// 전역 객체
console.log(globalThis);
console.log(Infinity);
console.log(NaN);
console.log(undefined);

// 전역 함수
eval('const num=2; console.log(num)');
console.log(isFinite(1));
console.log(isFinite(Infinity));
console.log(parseFloat('12.43'));
console.log(parseInt('12.43'));
console.log(parseInt('11'));

// URI : Uniforemd Resource Identifier : 어떤 리소스를 나타내는 단하나의 고유한 ID
// URL : URI 의 하위개념 , website 의 주소 등
// URL 은 아스키 문자로만 구성. 한글/특수문자 등은 이스케이프 처리 되어야 함.

const URL = 'https://드림코딩.com';
// 이스케이프 처리
const encoded = encodeURI(URL);
console.log(encoded);

const decoded = decodeURI(encoded);
console.log(decoded);

// 전체 URL 이 아닌 부분은 Component 이용해 이스케이프 처리 가능
const part = '드림코딩.com';
console.log(encodeURIComponent(part));
