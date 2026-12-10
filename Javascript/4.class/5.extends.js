class Animal {
  constructor(color) {
    this.color = color;
  }

  eat() {
    console.log('먹자!');
  }

  sleep() {
    console.log('잔다.');
  }
}

// Animal 의 속성과 메서드는 자식에 그대로 존재

class Tiger extends Animal {}

class Dog extends Animal {
  constructor(color, ownerName) {
    super(color); // Animal 의 생성자 호출
    this.ownerName = ownerName; // Dog 의 property
  }
  play() {
    // Dog 의 Method
    console.log('놀자~');
  }
  eat() {
    // Dog 의 eat 재정의
    super.eat(); // Animal 의 eat 호출
    console.log('강아지가 먹는다.');
  }
}

const dog = new Dog('red', 'ellie');
console.log(dog);
dog.sleep();
dog.eat();
dog.play();

const tiger = new Tiger('yellow');
console.log(tiger);
tiger.sleep();
tiger.eat();
