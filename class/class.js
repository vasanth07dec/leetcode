class User {
    static role = "Member";
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

const user = new User("Alice", 30);
console.log(user.role);

class Admin extends User {
  constructor(name, age, permissions) {
    super(name, age);
    this.permissions = permissions;
  }

  showPermissions() {
    console.log(`Admin ${this.name} has the following permissions: ${this.permissions.join(", ")}`)
    return this;
  }
}

const admin = new Admin("Charlie", 35, ["read", "write", "delete"]);
// console.log(admin.greet());
console.log(admin.showPermissions().greet());

// const userObj = {
//   name: "Bob",
//   age: 25,
//   greet: function () {
//     return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
//   },
// };

class Car {
    #year;
    constructor(make, model, year) {
        this._make = make;
        this._model = model;
        this.#year = year;
    }
    get make() {
        return this._make;
    }
    set make(value) {
        this._make = value;
    }
    get model() {
        return this._model;
    }
    set model(value) {
        this._model = value;
    }
    get year() {
        return this.#year;
    }
    set year(value) {
        console.log("through setter");
        this.#year = value;
    }

    getCarInfo() {
        return `${this.#year} ${this._make} ${this._model}`;
    }
}

const myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar.getCarInfo());
myCar.year = 2021;
console.log(myCar.getCarInfo());