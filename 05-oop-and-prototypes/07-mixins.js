const Serializable = {
  toJSONString() {
    return JSON.stringify(this);
  },
};

const Timestamped = {
  touch() {
    this.updatedAt = Date.now();
    return this.updatedAt;
  },
};

function applyMixins(TargetClass, ...mixins) {
  for (const mixin of mixins) {
    Object.assign(TargetClass.prototype, mixin);
  }
  return TargetClass;
}

class Note {
  constructor(title, body) {
    this.title = title;
    this.body = body;
  }
}

applyMixins(Note, Serializable, Timestamped);

if (require.main === module) {
  const n = new Note('JS', 'Mixins example');
  n.touch();
  console.log(n.toJSONString());
}

module.exports = { Serializable, Timestamped, applyMixins, Note };
