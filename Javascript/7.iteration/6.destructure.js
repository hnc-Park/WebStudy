// 구조 분해 할당
// Destructuring Assignment
// 데이터 뭉치(그룹화)를 쉽게 만드는 방법
const fruits = ['a', 'k', 's', 'b'];
const [first, second, ...others] = fruits;
console.log(first);
console.log(second);
console.log(others);

const point = [1, 2];
const [y, x = 0, z = 0] = point;
console.log(x);
console.log(y);
console.log(z);

function createEmoji() {
  return ['apple', 'a'];
}

const [title, emoji] = createEmoji();
console.log(title);
console.log(emoji);

// object 구조 분해 할당 시, 각 변수의 이름은 key 와 동일하게 맞춰 줘야 대응되어 값이 할당됨
const ellie = { name: 'Ellie', age: 20, job: 's/w engineer' };
function display({ name, age, job }) {
  console.log(name);
  console.log(age);
  console.log(job);
}
display(ellie);

const { name, age, job: occupation, pet = '강아지' } = ellie;
console.log(name);
console.log(age);
console.log(occupation);
console.log(pet);

// Quiz

const prop = {
  name: 'Button',
  styles: {
    size: 20,
    color: 'black',
  },
};

// prop 객체를 changeColor 에 전달 시 바로 prop.styles.color 에 접근 가능하도록 구조분해할당 사용해 인자 설정
// function changeColor({ name, styles: { size, color } }) {
//   console.log(color);
// }

function changeColor({ styles: { color } }) {
  console.log(color);
  //  console.log(styles); styles 는 변수가 아니라 사용 불가. 중첩 구조 분해 할당을 위한 임시 이름일 뿐
}

changeColor(prop);
