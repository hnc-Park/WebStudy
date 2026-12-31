// Nullish Coalescing Operator
// ?? null , undefined 인 경우에만 기본값 할당. 그 외는 변수 값 리턴
// || falshy 인 경우에 기본값 할당 ( 0 , -0, '' , null , undefined ...)

let num = 0;
console.log(num || '-1');
console.log(num ?? '-1', '하이');
