// 얕은 복사 shallow copy - 객체는 참조 타입 : 메모리 주소 전달
// 자바스크립트에서 객체의 복사는 항상 얕은 복사
// Array.from , concat, slice , spread(...) , Object.assign 등 사용 시 주의
// pizza object 내의 owner object 도 얕은 복사가 이루어진다.
const pizza = { name: 'pizza', price: 2, owner: { name: 'Ellie' } };
const ramen = { name: 'ramen', price: 3 };
const sushi = { name: 'sushi', price: 1 };

const store1 = [pizza, ramen];
const store2 = Array.from(store1);
console.log('store1', store1);
console.log('store2', store2);
store2.push(sushi);
console.log('store1', store1);
console.log('store2', store2);
pizza.price = 4;
console.log('store1', store1);
console.log('store2', store2);
