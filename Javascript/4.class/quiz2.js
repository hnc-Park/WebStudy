class Employee {
  #name;
  #dept;
  #mwh;
  #wage = 0;
  constructor(name, dept, mwh, wage) {
    this.#name = name;
    this.#dept = dept;
    this.#mwh = mwh;
    this.#wage = wage;
  }

  get name() {
    return this.#name;
  }
  get dept() {
    return this.#dept;
  }
  get mwh() {
    return this.#mwh;
  }
  calcWage = () => {
    return this.#wage * this.mwh;
  };
}

class REmployee extends Employee {
  static #PAY_RATE = 10000;
  constructor(name, dept, mwh) {
    super(name, dept, mwh, REmployee.#PAY_RATE);
  }
}

class PEmployee extends Employee {
  static #PAY_RATE = 8000;
  constructor(name, dept, mwh) {
    super(name, dept, mwh, PEmployee.#PAY_RATE);
  }
}

let james = new REmployee('james', 'dev', 30);
let tony = new PEmployee('james', 'qa', 20);

console.log(james.calcWage());
console.log(tony.calcWage());
