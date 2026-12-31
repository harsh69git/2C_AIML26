function formatGreeting(greeting, punctuation = '!') {
  return `${greeting}, ${this.name}${punctuation}`;
}

function demonstrateCallApplyBind(person) {
  const viaCall = formatGreeting.call(person, 'Hello', '.');
  const viaApply = formatGreeting.apply(person, ['Welcome', '!']);
  const bound = formatGreeting.bind(person, 'Hi');
  return { viaCall, viaApply, viaBind: bound('?') };
}

function customBind(fn, context, ...presetArgs) {
  return function (...laterArgs) {
    return fn.apply(context, [...presetArgs, ...laterArgs]);
  };
}

if (require.main === module) {
  console.log(demonstrateCallApplyBind({ name: 'Harsh' }));
}

module.exports = { formatGreeting, demonstrateCallApplyBind, customBind };
