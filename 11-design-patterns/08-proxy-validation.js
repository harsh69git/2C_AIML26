function createValidatedObject(target, validators) {
  return new Proxy(
    { ...target },
    {
      set(obj, prop, value) {
        if (validators[prop] && !validators[prop](value)) {
          throw new TypeError(`Invalid value for property '${String(prop)}': ${value}`);
        }
        obj[prop] = value;
        return true;
      },
    }
  );
}

module.exports = { createValidatedObject };
