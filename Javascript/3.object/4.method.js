const apple = {
  name: 'apple',
  display: function () {
    console.log(`${this.name}: apple!`); // 객체 내에서 자신(객체)의 멤버 접근시 this.key
  },
};

apple.display();
