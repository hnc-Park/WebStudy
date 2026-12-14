// UTC (협정 세계시 , 1970년 1월 1일 자정) 와의 밀리초 단위 시간차
console.log(new Date());
console.log(new Date('Jun 5, 2022'));
console.log(new Date('2022-12-17T03:24:00'));

console.log(Date.now());
console.log(Date.parse('2022-12-17T03:24:00'));

const now = new Date(); // Date 객체 생성. 현재 시각
now.setFullYear(2023);
now.setMonth(0); // index 0 : 1
console.log(now.getFullYear());
console.log(now.getDate()); // index 0 : 1
console.log(now.getDay()); // index 0 : 일요일 ... 6 : 토요일
console.log(now.getTime());
console.log(now);

console.log(now.toString());
console.log(now.toDateString());
console.log(now.toTimeString());
console.log(now.toISOString());
console.log(now.toLocaleString('en-US'));
console.log(now.toLocaleString('ko-KR'));
