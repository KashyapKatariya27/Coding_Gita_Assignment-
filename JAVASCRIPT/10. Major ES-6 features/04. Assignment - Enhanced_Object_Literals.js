// ==========================================
// 1. What Are Enhanced Object Literals?
// ==========================================

// Q1:
const book = {
  title: "Atomic Habits",
  author: "James Clear",
  price: 499,
  pages: 320,
};
console.log(book);

// Q2:
function createEmployeeBasic(name, age, department, salary) {
  return { name, age, department, salary };
}
console.log(createEmployeeBasic("Riya", 24, "Engineering", 55000));

// Q3:
function createProduct(name, price, discountPercent, category) {
  const ratingKey = `${category}_rating`;
  return {
    name,
    price,
    discountPercent,
    category,
    [ratingKey]: 4.5,
    getDiscountedPrice() {
      return this.price - (this.price * this.discountPercent) / 100;
    },
  };
}
const prod1 = createProduct("Headphones", 2000, 15, "audio");
console.log(prod1, prod1.getDiscountedPrice());


// ==========================================
// 2. Property Shorthand
// ==========================================

// Q1:
const name = "Aarav";
const age = 20;
const city = "Ahmedabad";
const studentShorthand = { name, age, city };
console.log(studentShorthand);

// Q2:
function createMobile(brand, model, price) {
  return { brand, model, price };
}
console.log(createMobile("Samsung", "S23 FE", 54999));

// Q3:
function createEmployee(name, age, salary, department) {
  const isPermanent = true;
  const joiningYear = new Date().getFullYear();
  const annualSalary = salary * 12;
  return { name, age, salary, department, isPermanent, joiningYear, annualSalary };
}
console.log(createEmployee("Karan", 26, 40000, "IT"));


// ==========================================
// 3. Method Shorthand
// ==========================================

// Q1:
const calculator = {
  a: 12,
  b: 8,
  add() {
    console.log(this.a + this.b);
  },
};
calculator.add();

// Q2:
const studentMethods = {
  name: "Priya",
  age: 21,
  marks: 78,
  showDetails() {
    console.log(`Name: ${this.name}, Age: ${this.age}, Marks: ${this.marks}`);
  },
  checkResult() {
    console.log(this.marks >= 40 ? "Pass" : "Fail");
  },
};
studentMethods.showDetails();
studentMethods.checkResult();

// Q3:
const accountA = {
  accountHolder: "Kashyap",
  balance: 10000,
  accountNumber: "ACC101",
  deposit(amount) {
    this.balance += amount;
  },
  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient balance");
      return false;
    }
    this.balance -= amount;
    return true;
  },
  checkBalance() {
    console.log(`Balance (${this.accountNumber}): ${this.balance}`);
  },
  transfer(amount, anotherAccount) {
    if (this.withdraw(amount)) {
      anotherAccount.deposit(amount);
    }
  },
};

const accountB = {
  accountHolder: "Dev",
  balance: 2000,
  accountNumber: "ACC102",
  deposit(amount) {
    this.balance += amount;
  },
  withdraw(amount) {
    if (amount > this.balance) return false;
    this.balance -= amount;
    return true;
  },
  checkBalance() {
    console.log(`Balance (${this.accountNumber}): ${this.balance}`);
  },
  transfer(amount, anotherAccount) {
    if (this.withdraw(amount)) anotherAccount.deposit(amount);
  },
};

accountA.transfer(2500, accountB);
accountA.checkBalance();
accountB.checkBalance();


// ==========================================
// 4. Computed Property Names
// ==========================================

// Q1:
const key = "marks";
const scoreObj = { [key]: 95 };
console.log(scoreObj);

// Q2:
const subject1 = "Maths";
const subject2 = "Science";
const subject3 = "English";
const studentMarks = {
  [subject1]: 90,
  [subject2]: 85,
  [subject3]: 92,
};
console.log(studentMarks);

// Q3:
function createReport(studentName, year, marks) {
  return {
    name: studentName,
    year,
    [`marks_${year}`]: marks,
    [`result_${year}`]: marks >= 40 ? "Pass" : "Fail",
  };
}
console.log(createReport("Arjun", 2025, 85));


// ==========================================
// 5. Combining All Three Features
// ==========================================

// Q1:
const stuName = "Meera";
const stuAge = 19;
const mathKey = "Maths";
const studentCombined = {
  name: stuName,
  age: stuAge,
  [mathKey]: 94,
  showDetails() {
    console.log(`${this.name} (${this.age}) - ${mathKey}: ${this[mathKey]}`);
  },
};
studentCombined.showDetails();

// Q2:
const prodName = "SSD";
const prodPrice = 4500;
const prodQty = 3;
const warehouseKey = "stock_ahmedabad";
const productCombined = {
  name: prodName,
  price: prodPrice,
  quantity: prodQty,
  [warehouseKey]: 25,
  calculateTotal() {
    return this.price * this.quantity;
  },
};
console.log(productCombined, productCombined.calculateTotal());

// Q3:
function createEmployeeFull(name, age, department, salary, joiningYear) {
  const currentYear = new Date().getFullYear();
  const expKey = `experience_${joiningYear}`;
  return {
    name,
    age,
    department,
    salary,
    joiningYear,
    [expKey]: currentYear - joiningYear,
    showDetails() {
      console.log(
        `${this.name}, ${this.age}, ${this.department}, Salary: ${this.salary}, Joined: ${this.joiningYear}, ${expKey}: ${this[expKey]}`
      );
    },
    calculateBonus() {
      return this.salary * 12 * 0.1;
    },
  };
}
const empFull = createEmployeeFull("Neha", 28, "Product", 50000, 2022);
empFull.showDetails();
console.log("Bonus:", empFull.calculateBonus());


// ==========================================
// 6. Practical Use Cases
// ==========================================

// Q1:
function getStudent() {
  const name = "Rohan";
  const age = 20;
  const branch = "CSE";
  return { name, age, branch };
}
console.log(getStudent());

// Q2:
function createFormData(fieldName, value) {
  return { [fieldName]: value };
}
console.log(createFormData("email", "student@gmail.com"));

// Q3:
function sendResponse(statusCode, data, message) {
  return {
    statusCode,
    data,
    message,
    timestamp: Date.now(),
    [`http_${statusCode}`]: statusCode < 400,
  };
}
console.log(sendResponse(200, { id: 1 }, "OK"));