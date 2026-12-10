// 생성자 함수 , 대문자 시작
function Fruit(name, emoji) {
  this.name = name; // name key
  this.emoji = emoji; // emoji key
  this.display = () => {
    // display method
    console.log(`${this.name} : ${this.emoji}`);
  };
  // return this; // 생략 가능. 자동 추가
}

const apple = new Fruit('apple', 'ap'); // apple 객체 생성
const orange = new Fruit('orange', 'or'); // orange 객체 생성

console.log(apple);
console.log(orange);
console.log(apple.name);
console.log(orange.emoji);
apple.display();
