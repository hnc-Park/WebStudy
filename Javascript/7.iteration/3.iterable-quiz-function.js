function makeIterable(initValue, maxValue, callback) {
    return {
  [Symbol.iterator]: () => {
    const max = maxValue;
    let num = initValue;
    return 
    {
        next() {
            return {value:callback(num++) , done : num>max};
        }
    };
  },
};
}

const multiple = makeIterable(0,20,(n)=>n*2);
for(const num of multiple)
{
    console.log(num);
}
    
const single = makeIterable(0,20,(n)=>n);
for(const num of multiple)
{
    console.log(num);
}