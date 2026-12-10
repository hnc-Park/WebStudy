// Accessor Property
// 속성같은 함수

class Student {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  // 속성 접근
  get fullName() {
    return `${this.lastName} ${this.firstName}`;
  }

  // 속성 값 설정 ( 여기서는 출력만 )
  set fullName(value) {
    console.log('set', value);
  }
}

const student = new Student('수지', '김');
console.log(student.firstName);
console.log(student.fullName);
student.firstName = '안나';
console.log(student.firstName);
console.log(student.fullName);
student.fullName = '김철수';
