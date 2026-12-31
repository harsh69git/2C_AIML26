function createRectangle(width, height) {
  return {
    width,
    height,
    get area() {
      return this.width * this.height;
    },
    get perimeter() {
      return 2 * (this.width + this.height);
    },
    set scale(factor) {
      if (factor <= 0) throw new RangeError('Scale factor must be positive');
      this.width *= factor;
      this.height *= factor;
    },
  };
}

function defineReadOnly(obj, key, value) {
  Object.defineProperty(obj, key, {
    value,
    writable: false,
    enumerable: true,
    configurable: false,
  });
  return obj;
}

if (require.main === module) {
  const r = createRectangle(4, 5);
  r.scale = 2;
  console.log(r.area, r.perimeter);
}

module.exports = { createRectangle, defineReadOnly };
