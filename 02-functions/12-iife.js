const IdGenerator = (function () {
  let current = 0;
  return {
    next(prefix = 'ID') {
      current += 1;
      return `${prefix}-${String(current).padStart(4, '0')}`;
    },
    peek() {
      return current;
    },
    reset() {
      current = 0;
    },
  };
})();

const AppConfig = (function (defaults) {
  const settings = { ...defaults };
  return Object.freeze({
    get: (key) => settings[key],
    all: () => ({ ...settings }),
  });
})({ env: 'development', version: '1.0.0' });

if (require.main === module) {
  console.log(IdGenerator.next('EMP'), IdGenerator.next('EMP'), AppConfig.all());
}

module.exports = { IdGenerator, AppConfig };
