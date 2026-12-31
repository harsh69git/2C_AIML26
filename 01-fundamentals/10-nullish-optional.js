function getNestedCity(user) {
  return user?.address?.city ?? 'Unknown City';
}

function invokeIfPresent(obj, methodName, ...args) {
  return obj?.[methodName]?.(...args);
}

function applyDefaults(config) {
  const result = { ...config };
  result.port ??= 3000;
  result.retries ??= 3;
  result.timeout ??= 5000;
  result.debug ??= false;
  return result;
}

function readConfigValue(env, key, fallback) {
  return env?.[key] ?? fallback;
}

if (require.main === module) {
  console.log(getNestedCity({ address: {} }));
  console.log(applyDefaults({ port: 0, debug: false }));
}

module.exports = { getNestedCity, invokeIfPresent, applyDefaults, readConfigValue };
