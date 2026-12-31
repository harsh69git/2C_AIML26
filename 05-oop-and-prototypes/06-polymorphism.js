class Shape {
  area() {
    throw new Error('area() must be implemented by subclass');
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(width, height) {
    super();
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }
  area() {
    return 0.5 * this.base * this.height;
  }
}

function totalArea(shapes) {
  return shapes.reduce((sum, s) => sum + s.area(), 0);
}

if (require.main === module) {
  console.log(totalArea([new Circle(1), new Rectangle(2, 3), new Triangle(4, 5)]));
}

module.exports = { Shape, Circle, Rectangle, Triangle, totalArea };
