// return 을 명시적으로 작성하지 않으면 return undefined 가 자동으로 반환됨
function add(a, b) {}

const result = add(1, 2);
console.log(result);

// return = return undefined = 함수 즉시 종료
function print(num) {
  if (num < 0) {
    return;
  }
  console.log(num);
}

print(12);
print(-12);
