let apple = {
  name: 'apple',
  'hello-bye': 'hi',
  0: 1,
  ['hello-bye1']: 'hi1',
};

// 객체의 속성 접근 방법은 1. dot notation 2. bracket notation
console.log(apple.name);
console.log(apple['name']);
console.log(apple['hello-bye']);
console.log(apple['hello-bye1']);
console.log(apple['0']);

// 속성 추가
apple.emoji = 'aemoji';
console.log(apple.emoji);
console.log(apple['emoji']);

// 속성 삭제
delete apple.emoji;
console.log(apple);
