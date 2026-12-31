class Temperature {
  static count = 0;

  constructor(celsius) {
    this.celsius = celsius;
    Temperature.count += 1;
  }

  static fromFahrenheit(f) {
    return new Temperature(((f - 32) * 5) / 9);
  }

  static fromKelvin(k) {
    return new Temperature(k - 273.15);
  }

  toFahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  }

  toKelvin() {
    return this.celsius + 273.15;
  }
}

if (require.main === module) {
  const t = Temperature.fromFahrenheit(212);
  console.log('Celsius:', t.celsius, 'Kelvin:', t.toKelvin());
}

module.exports = { Temperature };
