// 객체를 만드는 템플릿
// 1. 생성자 함수
// 2. 클래스

// 클래스 Fruit
class Fruit {
  // 생성자 : new 로 객체를 생성할때 호출되는 함수
  constructor(name, emoji) {
    this.name = name; // name key
    this.emoji = emoji; // emoji key
  }

  display = () => {
    console.log(`${this.name} : ${this.emoji}`);
  };
}

const apple = new Fruit('apple', 'ap'); // apple Fruit 인스턴스 생성
const orange = new Fruit('orange', 'or'); // orange Fruit 인스턴스 생성

console.log(apple);
console.log(orange);
console.log(apple.name);
console.log(orange.emoji);
apple.display();
