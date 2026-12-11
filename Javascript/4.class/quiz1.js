// 0 이상 값으로 초기화 한 뒤 하나씩 숫자를 증가할 수 있는 Counter Class 만들기

class Counter {
  #value;
  constructor(value) {
    if (value < 0 || isNaN(value)) {
      this.#value = 0;
      // return
    } else {
      this.#value = value;
    }
  }

  increase() {
    this.#value++;
  }

  get value() {
    return this.#value;
  }
}

let counter = new Counter(1);
console.log(counter.value);
counter.increase();
console.log(counter.value);
