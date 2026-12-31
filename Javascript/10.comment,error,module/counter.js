let count = 0;

// export default function increase() { // 모듈(파일) 에서 하나의 이름만 export 할 때. 이 모듈을 참조하는 쪽에서는 아무 이름으로나 사용 가능
//   count++;
//   console.log(count);
// }

export function increase() {
  count++;
  console.log(count);
}

export function getCount() {
  return count;
}
