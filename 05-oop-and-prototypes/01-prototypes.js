const animalProto = {
  speak() {
    return `${this.name} makes a sound`;
  },
};

function createDog(name, breed) {
  const dog = Object.create(animalProto);
  dog.name = name;
  dog.breed = breed;
  dog.speak = function () {
    return `${this.name} barks`;
  };
  return dog;
}

function getPrototypeChain(obj) {
  const chain = [];
  let current = Object.getPrototypeOf(obj);
  while (current !== null) {
    chain.push(current.constructor?.name ?? 'Object');
    current = Object.getPrototypeOf(current);
  }
  return chain;
}

if (require.main === module) {
  const dog = createDog('Bruno', 'Labrador');
  console.log(dog.speak(), getPrototypeChain(dog));
}

module.exports = { animalProto, createDog, getPrototypeChain };
