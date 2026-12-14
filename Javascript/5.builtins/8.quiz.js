// 1. 문자열의 모든 캐릭터를 한줄에 하나씩 출력

const text = 'Hello World!';
for (let i = 0; i < text.length; i++) {
  console.log(text[i]);
}

// 2. 사용자들의 id를 잘라내어 각각의 id를 배열에 보관
const ids = 'user1, user2, user3, user4';
const idArr = ids.split(', ');

console.log(idArr);

// 3. 1초에 한번식 날짜 포함 시간 출력
setInterval(() => {
  console.log(new Date());
}, 1000);
