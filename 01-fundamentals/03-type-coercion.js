function explicitConversions(input) {
  return {
    asString: String(input),
    asNumber: Number(input),
    asBoolean: Boolean(input),
    parsedInt: parseInt(input, 10),
    parsedFloat: parseFloat(input),
  };
}

function strictVsLooseExamples() {
  return {
    looseZeroFalse: 0 == false,
    strictZeroFalse: 0 === false,
    looseNullUndefined: null == undefined,
    strictNullUndefined: null === undefined,
    looseStrNum: '5' == 5,
    strictStrNum: '5' === 5,
  };
}

function safeToNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

if (require.main === module) {
  console.log(explicitConversions('42.5px'));
  console.log(strictVsLooseExamples());
}

module.exports = { explicitConversions, strictVsLooseExamples, safeToNumber };
