// try catch finally

function readFile(path) {
  throw new Error('파일 경로 못찾음');
  // 에러 발생 시 하위 코드는 실행 안함
  return '파일 내용';
}

function processFile(path) {
  let content;
  try {
    // 에러 발생 가능한 코드를 try 블록화
    content = readFile(path);
  } catch (error) {
    // 에러 발생 시 에러를 error 로 받아 처리
    console.log(error); // 에러 정보 표시
    content = '기본 내용';
  } finally {
    console.log('error 발생 여부와 상관 없이 항상 실행되는 finally 블록');
  }
  const result = 'hi ' + content;
  return result;
}

const result = processFile('경로');
console.log(result);
