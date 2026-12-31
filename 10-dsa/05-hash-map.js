class HashMap {
  constructor(size = 31) {
    this.buckets = Array.from({ length: size }, () => []);
    this.count = 0;
  }

  #hash(key) {
    const str = String(key);
    let hash = 0;
    for (let i = 0; i < str.length; i += 1) {
      hash = (hash * 31 + str.charCodeAt(i)) % this.buckets.length;
    }
    return hash;
  }

  set(key, value) {
    const bucket = this.buckets[this.#hash(key)];
    const existing = bucket.find(([k]) => k === key);
    if (existing) existing[1] = value;
    else { bucket.push([key, value]); this.count += 1; }
    return this;
  }

  get(key) {
    const bucket = this.buckets[this.#hash(key)];
    const found = bucket.find(([k]) => k === key);
    return found ? found[1] : undefined;
  }

  delete(key) {
    const bucket = this.buckets[this.#hash(key)];
    const idx = bucket.findIndex(([k]) => k === key);
    if (idx === -1) return false;
    bucket.splice(idx, 1);
    this.count -= 1;
    return true;
  }
}

module.exports = { HashMap };
