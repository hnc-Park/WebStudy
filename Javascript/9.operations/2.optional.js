// Optional Chaining Operator
// ES11
// ?.

let item = { price: 1 };
const price = item?.price; // <=> let price = item && item.price;
console.log(price);

let obj = { name: 'dog', owner: { name: 'ellie' } };
function printName(obj) {
  //   const ownerName = obj && obj.owner && obj.owner.name; Same with below
  const ownerName = obj?.owner?.name;
  console.log(ownerName);
}

printName();
printName(obj);
