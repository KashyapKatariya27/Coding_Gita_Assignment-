// Q1
{
  const x = 10;
  const double = (n) => n * 2;
  console.log("Q1:", double(x) + 5); // 25
}

// Q2
{
  const greet = (name) => `Hello ${name}`;
  const version = "1.0";
  console.log("Q2:", greet("Amit"), version);
}

// Q3 (Fix: default export is imported without curly braces)
{
  class Student {
    constructor(name) {
      this.name = name;
    }
  }
  const s = new Student("Riya");
  console.log("Q3:", s.name);
}

// Q4 (Fix: named exports must be destructured with {})
{
  const config = { apiKey: "abc123", timeout: 5000 };
  const { apiKey, timeout } = config;
  console.log("Q4:", apiKey, timeout);
}

// Q5 (Result: TypeError on reassigning imported binding; mutate via exported fn)
{
  const counterModule = (() => {
    let count = 0;
    return {
      get count() {
        return count;
      },
      increase() {
        count++;
      },
    };
  })();
  counterModule.increase();
  console.log("Q5:", counterModule.count); // 1 (direct `count = 100` throws TypeError)
}

// --- Section 2 ---

// Q6: Named exports allow multiple exports with exact names; default export is one primary value per file.
// Q7: a) No. b) Yes, reassigning throws. c) Enables strict mode, defer, scope, and module syntax. d) Namespace object of exports.
// Q8: 1) Strict mode by default. 2) Module-scoped globals. 3) Static/hoisted imports.

// --- Section 3 ---

// Q9: calculator.js + main.js
{
  const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
  };
  const { add, subtract, multiply } = calculator;
  console.log("Q9:", add(10, 5), subtract(10, 5), multiply(10, 5));
}

// Q10: logger.js + app.js
{
  const LEVEL = "INFO";
  const logMessage = (message) => console.log("Q10 LOG: " + message);
  console.log("Q10 Level:", LEVEL);
  logMessage("App started");
}

// Q11: user.js + settings.js + main.js
{
  const User = {
    name: "Kashyap",
    age: 20,
    getInfo() {
      return `${this.name} (${this.age})`;
    },
  };
  const settings = {
    theme: "dark",
    getTheme() {
      return this.theme;
    },
  };
  console.log("Q11:", User.getInfo(), settings.getTheme());
}

// Q12: helpers.js + main.js (named & namespace)
{
  function sayHi(name) {
    return `Hi, ${name}`;
  }
  function sayBye(name) {
    return `Bye, ${name}`;
  }
  function sayThanks(name) {
    return `Thanks, ${name}`;
  }
  const helpers = { sayHi, sayBye, sayThanks };
  const { sayHi: hi, sayBye: bye, sayThanks: thanks } = helpers;
  console.log("Q12:", hi("Amit"), bye("Amit"), thanks("Amit"));
  console.log("Q12 ns:", helpers.sayHi("Riya"), helpers.sayThanks("Riya"));
}

// Q13: js/math.js + js/main.js
{
  const PI = 3.14159;
  const square = (n) => n * n;
  console.log("Q13:", square(6), PI * square(3));
}

// Q14: messages.js + main.js
{
  const appName = "CodeMaster";
  const welcome = (name) => "Welcome, " + name;
  console.log("Q14:", `${welcome("Kashyap")} to ${appName}`);
}

// Q15: mathUtils.js + main.js (import * as calc)
{
  const calc = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => (b === 0 ? null : a / b),
  };
  console.log("Q15:", calc.add(20, 4), calc.subtract(20, 4), calc.divide(20, 4));
}

// Q16: colors.js -> theme.js -> app.js
{
  const colors = { primary: "blue", secondary: "green" };
  const theme = { ...colors };
  console.log("Q16:", theme.primary, theme.secondary);
}

// Q17: validator.js + main.js
{
  const isEmail = (email) => email.includes("@");
  const isStrongPassword = (password) => password.length >= 6;
  console.log("Q17:", isEmail("user@example.com"), isStrongPassword("abc123"));
}

// Q18: navbar.js + index.js
{
  function createNavbar() {
    return `<nav><img src="https://via.placeholder.com/110x36?text=LOGO" alt="Logo" /><button>Login</button><button>Signup</button></nav>`;
  }
  if (typeof document !== "undefined") {
    document.body.insertAdjacentHTML("afterbegin", createNavbar());
  }
  console.log("Q18:", createNavbar());
}

// Q19: store.js + main.js
{
  const discount = 10;
  const applyDiscount = (price) => price - (price * discount) / 100;
  class Product {
    constructor(name, price) {
      this.name = name;
      this.price = price;
    }
  }
  const item = new Product("Mechanical Keyboard", 3000);
  console.log("Q19:", item.name, applyDiscount(item.price));
}

// Q20: student.js + school.js + main.js
{
  class Student {
    constructor(name, marks) {
      this.name = name;
      this.marks = marks;
    }
    getResult() {
      return this.marks >= 40 ? "Pass" : "Fail";
    }
  }
  const schoolName = "CodingGita Public School";
  const s1 = new Student("Aarav", 76);
  const s2 = new Student("Diya", 34);
  console.log("Q20:", `${schoolName} - ${s1.name}: ${s1.getResult()}, ${s2.name}: ${s2.getResult()}`);
}