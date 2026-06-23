const CanSwim = {
  swim() {
    console.log("Swimming...");
  }
};

const CanFly = {
  fly() {
    console.log("Flying...");
  }
};

class Bird {}

Object.assign(Bird.prototype, CanSwim, CanFly);

const bird = new Bird();
bird.swim(); // "Swimming..."
bird.fly();  // "Flying..."