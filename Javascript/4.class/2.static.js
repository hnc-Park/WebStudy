// 클래스 Fruit
// static 정적 프로퍼티,메서드

class Fruit {
  // 클래스 레벨 속성
  static MAX_FRUITS = 4;
  // 생성자 : new 로 객체를 생성할때 호출되는 함수
  constructor(name, emoji) {
    // 인스턴스 레벨 속성
    this.name = name; // name key
    this.emoji = emoji; // emoji key
  }

  // 클래스 레벨 메서드
  static makeRandomFruit() {
    // Fruit Instance 생성해 리턴
    // 클래스 레벨 메서드에서는  this 참조 불가
    return new Fruit('banana', 'bn');
  }

  // 인스턴스 레벨 메서드
  display = () => {
    console.log(`${this.name} : ${this.emoji}`);
  };
}

const banana = Fruit.makeRandomFruit();
console.log(banana);
console.log(Fruit.MAX_FRUITS);

const apple = new Fruit('apple', 'ap'); // apple Fruit 인스턴스 생성
const orange = new Fruit('orange', 'or'); // orange Fruit 인스턴스 생성

console.log(apple);
console.log(orange);
console.log(apple.name);
console.log(orange.emoji);
apple.display();
