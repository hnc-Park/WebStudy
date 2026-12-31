// error bubbling , propagating

function a() {
  throw new Error('error!');
}

function b() {
  try {
    a();
  } catch (error) {
    console.log('error bubbling');
    // throw error; // rethrow error
  }
}

function c() {
  b();
}

try {
  c();
} catch (error) {
  console.log('error catch');
}
console.log('done!');
