// 주어진 배열에서 중복을 제거해서 새로운 배열로 만들어라
const fruits = ['b', 'a', 'g', 'b', 'a', 'p'];
const set = new Set(fruits);
const newarr = [...set];
console.log(newarr);

// or

function removeDuplication(array) {
  return [...new Set(array)];
}
console.log(removeDuplication(fruits));

// 주어진 두 세트의 공통된 아이템만 담고 있는 세트 만들기
const set1 = new Set([1, 2, 3, 4, 5]);
const set2 = new Set([1, 2, 3]);

function func(s1, s2) {
  const s3 = new Set();
  s2.forEach((item, _, s1) => {
    if (s1.has(item)) {
      s3.add(item);
    }
  });
  return s3;
}

const res = func(set1, set2);
console.log(res);

// or

function findIntersec(set1, set2) {
  return new Set([...set1].filter((item) => set2.has(item)));
}

console.log(findIntersec(set1, set2));
