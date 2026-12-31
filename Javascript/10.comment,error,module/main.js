// import { increase as increase1 } from './counter'; // increase 이름을 increase1 으로 가져옴
// import { increase, getCount } from './counter'; // increase  ,getCount 이름을 가져옴
import * as counter from './counter.js'; // counter.js 모듈을 counter 객체로 가져옴

counter.increase();
counter.increase();
counter.increase();
console.log(counter.getCount());
