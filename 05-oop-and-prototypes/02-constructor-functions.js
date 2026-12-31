function Student(name, rollNo, marks = []) {
  this.name = name;
  this.rollNo = rollNo;
  this.marks = [...marks];
}

Student.prototype.addMark = function (mark) {
  if (mark < 0 || mark > 100) throw new RangeError('Mark must be between 0 and 100');
  this.marks.push(mark);
};

Student.prototype.average = function () {
  if (this.marks.length === 0) return 0;
  return this.marks.reduce((a, b) => a + b, 0) / this.marks.length;
};

Student.prototype.summary = function () {
  return `${this.name} (#${this.rollNo}): ${this.average().toFixed(2)}%`;
};

if (require.main === module) {
  const s = new Student('Harsh', 101, [85, 90, 95]);
  console.log(s.summary());
}

module.exports = { Student };
