const userTarget = {};
const validator = {
  set: (target, prop, value) => {
    if (prop === 'name') {
      if (typeof value !== 'string' || value.length !== 7) {
        throw new Error("Invalid Name: Must be a string ");
      }
      if (!/^[a-zA-Z]+$/.test(value)) {
         throw new Error("all 7 must be chars");
      }
      
    }

    if (prop === 'address') {
      if (typeof value !== 'string') {
        throw new Error("Invalid Address: Must be a string.");
      }
    }

    if (prop === 'age') {
      if (typeof value !== 'number' || value < 25 || value > 60) {
        throw new Error("Invalid Age: Must be a number between 25 and 60.");
      }
    }
    target[prop] = value;
    return true; 
  }
};
const obj = new Proxy(userTarget, validator);
obj.name="Alaa7os"
obj.age=27
obj.address="Nasrcity"