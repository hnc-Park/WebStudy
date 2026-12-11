// Field 속성과 그 접근 지정자 private(#) , public(default)
// private : 클래스 내부에서만 접근가능 (접근시 # 사용) , public 어디서든 접근 가능

class Fruit {
  #name; // 생성자에 선언시 없어도 되나 private 지정 위해
  #emoji;
  #type = '과일'; // 생성자 없이 초기화
  constructor(name, emoji) {
    this.#name = name; // name key
    this.#emoji = emoji; // emoji key
  }

  #display = () => {
    console.log(`${this.#name} : ${this.#emoji}`);
  };
}

const apple = new Fruit('apple', 'ap'); // apple Fruit 인스턴스 생성
console.log(apple);
