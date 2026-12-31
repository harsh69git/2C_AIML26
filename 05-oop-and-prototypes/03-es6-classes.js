class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  describe() {
    return `${this.year} ${this.make} ${this.model}`;
  }
}

class ElectricCar extends Vehicle {
  constructor(make, model, year, batteryKwh) {
    super(make, model, year);
    this.batteryKwh = batteryKwh;
  }

  describe() {
    return `${super.describe()} (${this.batteryKwh} kWh EV)`;
  }

  estimateRange(kmPerKwh = 6) {
    return this.batteryKwh * kmPerKwh;
  }
}

if (require.main === module) {
  const ev = new ElectricCar('Tata', 'Nexon EV', 2026, 45);
  console.log(ev.describe(), ev.estimateRange());
}

module.exports = { Vehicle, ElectricCar };
