// Math Class
// static properties and methods

console.log(Math.E); //Euler Cosntant
console.log(Math.PI); // 원주율 Pi 값

// static methods

console.log(Math.abs(-10)); // 절댓값
console.log(Math.ceil(1.4)); // 소숫점 이하를 올림
console.log(Math.floor(1.4)); // 소숫점 이하를 내림
console.log(Math.round(1.4)); // 반올림
console.log(Math.round(1.7)); // 반올림
console.log(Math.trunc(1.5432)); // 정수만 반환

console.log(Math.max(1, 3, 4)); // 최대
console.log(Math.min(1, 3, 4)); // 최소

// 제곱
console.log(Math.pow(3, 2));
console.log(3 ** 2);

// 제곱근
console.log(Math.sqrt(9));

// random value  반환 (0 < < 1 사이)
console.log(Math.random());
// 1<= <=10 의 랜덤 정수
console.log(Math.floor(Math.random() * 10 + 1));
