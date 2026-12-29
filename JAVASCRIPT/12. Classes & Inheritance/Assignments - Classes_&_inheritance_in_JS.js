// 1. What is a Class in JavaScript?

// S1.Q1 (Fix: use `new` and assign to `this.brand` / `this.ram`; Output: Brand: HP, RAM: 16GB)
{
  class Laptop {
    constructor(brand, ram) {
      this.brand = brand;
      this.ram = ram;
    }
    showSpecs() {
      console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
    }
  }
  const l1 = new Laptop("HP", 16);
  l1.showSpecs();
}

// S1.Q2 (Fix: add `()` after method name `toFahrenheit()`; Output: 77)
{
  class Temperature {
    constructor(celsius) {
      this.celsius = celsius;
    }
    toFahrenheit() {
      return (this.celsius * 9) / 5 + 32;
    }
  }
  const t = new Temperature(25);
  console.log(t.toFahrenheit());
}

// S1.Q3: A class is a blueprint/template; an object is an instance created from it with `new`.
// `constructor` initializes per-instance properties. Methods live on `Class.prototype` so all instances share them in memory.

// S1.Q4:
{
  class MovieTicket {
    constructor(movieName, seatNumber, price) {
      this.movieName = movieName;
      this.seatNumber = seatNumber;
      this.price = price;
    }
    printTicket() {
      console.log(`Movie: ${this.movieName}, Seat: ${this.seatNumber}, Price: Rs. ${this.price}`);
    }
  }
  const t1 = new MovieTicket("Dune", "A1", 350);
  const t2 = new MovieTicket("Interstellar", "B4", 400);
  const t3 = new MovieTicket("Inception", "C7", 300);
  t1.printTicket();
  t2.printTicket();
  t3.printTicket();
}

// S1.Q5:
{
  class WaterBottle {
    constructor(brand, capacityInLitres) {
      this.brand = brand;
      this.capacityInLitres = capacityInLitres;
    }
    isReusable() {
      return this.capacityInLitres > 1;
    }
  }
  const b1 = new WaterBottle("Milton", 1.5);
  const b2 = new WaterBottle("Bisleri", 0.5);
  console.log(b1.brand, b1.isReusable());
  console.log(b2.brand, b2.isReusable());
}

// ==========================================================
// 2. What is Inheritance?
// ==========================================================

// S2.Q1 (Fix: pass argument to `new Fan("Table Fan")`; Output: Table Fan is now ON / Table Fan is rotating)
{
  class Appliance {
    constructor(name) {
      this.name = name;
    }
    turnOn() {
      console.log(`${this.name} is now ON`);
    }
  }
  class Fan extends Appliance {
    rotate() {
      console.log(`${this.name} is rotating`);
    }
  }
  const f = new Fan("Table Fan");
  f.turnOn();
  f.rotate();
}

// S2.Q2 (Fix: call `super(type)` before `this.type`; Output: Playing the Acoustic / Acoustic)
{
  class Instrument {
    constructor(type) {
      this.type = type;
    }
  }
  class Guitar extends Instrument {
    constructor(type) {
      super(type);
      this.type = type;
    }
    play() {
      console.log(`Playing the ${this.type}`);
    }
  }
  const g = new Guitar("Acoustic");
  g.play();
  console.log(g.type);
}

// S2.Q3: Inheritance lets one class reuse another's behavior. `extends` wires the child prototype to the parent prototype (`Object.setPrototypeOf`).

// S2.Q4:
{
  class Furniture {
    materialInfo() {
      console.log("Made of wood");
    }
  }
  class Chair extends Furniture {
    hasArmrest() {
      console.log("Chair has armrests");
    }
  }
  const c = new Chair();
  c.materialInfo();
  c.hasArmrest();
}

// S2.Q5:
{
  class Account {
    constructor(username, email) {
      this.username = username;
      this.email = email;
    }
  }
  class PremiumAccount extends Account {
    constructor(username, email, subscriptionPlan) {
      super(username, email);
      this.subscriptionPlan = subscriptionPlan;
    }
  }
  const acc = new PremiumAccount("kk", "kk@example.com", "Annual");
  console.log(acc.username, acc.email, acc.subscriptionPlan);
}

// ==========================================================
// 3. What is super() in JavaScript?
// ==========================================================

// S3.Q1 (Fix: call `super(brand)` first; Output: OnePlus runs on Android)
{
  class Device {
    constructor(brand) {
      this.brand = brand;
    }
  }
  class Smartphone extends Device {
    constructor(brand, os) {
      super(brand);
      this.os = os;
      this.brand = brand;
    }
    info() {
      console.log(`${this.brand} runs on ${this.os}`);
    }
  }
  const s = new Smartphone("OnePlus", "Android");
  s.info();
}

// S3.Q2 (Fix: pass `name` to `super(name)`; Output: Ordered Large Margherita)
{
  class Food {
    constructor(name) {
      this.name = name;
    }
  }
  class Pizza extends Food {
    constructor(name, size) {
      super(name);
      this.size = size;
    }
    order() {
      console.log(`Ordered ${this.size} ${this.name}`);
    }
  }
  const p = new Pizza("Margherita", "Large");
  p.order();
}

// S3.Q3: The parent constructor creates `this` for derived classes; accessing `this` or omitting `super()` throws `ReferenceError`.

// S3.Q4:
{
  class Course {
    constructor(title, duration) {
      this.title = title;
      this.duration = duration;
    }
  }
  class OnlineCourse extends Course {
    constructor(title, duration, platform) {
      super(title, duration);
      this.platform = platform;
    }
    showCourseInfo() {
      console.log(`${this.title} (${this.duration}) on ${this.platform}`);
    }
  }
  const oc = new OnlineCourse("JS Mastery", "8 weeks", "Coursera");
  oc.showCourseInfo();
}

// S3.Q5:
{
  class VehiclePart {
    constructor(partName, cost) {
      this.partName = partName;
      this.cost = cost;
    }
  }
  class Engine extends VehiclePart {
    constructor(partName, cost, horsePower) {
      super(partName, cost);
      this.horsePower = horsePower;
    }
    showEngine() {
      console.log(`${this.partName}, Cost: ${this.cost}, HP: ${this.horsePower}`);
    }
  }
  const eng = new Engine("V6 Turbo", 250000, 380);
  eng.showEngine();
}

// ==========================================================
// 4. Method Overriding
// ==========================================================

// S4.Q1 (Fix: add `()` to `play()`; Output: Playing video with subtitles)
{
  class MediaPlayer {
    play() {
      console.log("Playing media...");
    }
  }
  class VideoPlayer extends MediaPlayer {
    play() {
      console.log("Playing video with subtitles");
    }
  }
  const v = new VideoPlayer();
  v.play();
}

// S4.Q2 (Fix: invoke `super.send()`; Output: Sending notification / Push notification delivered)
{
  class NotificationService {
    send() {
      console.log("Sending notification");
    }
  }
  class PushNotification extends NotificationService {
    send() {
      super.send();
      console.log("Push notification delivered");
    }
  }
  const n = new PushNotification();
  n.send();
}

// S4.Q3: Redefining a parent method in a child class; call `super.method()` to invoke the parent version. Useful for customizing behavior while keeping shared logic.

// S4.Q4:
{
  class Transport {
    move() {
      console.log("Moving...");
    }
  }
  class Train extends Transport {
    move() {
      console.log("Train runs on tracks");
    }
  }
  class Airplane extends Transport {
    move() {
      console.log("Airplane flies in the sky");
    }
  }
  new Train().move();
  new Airplane().move();
}

// S4.Q5:
{
  class Report {
    generate() {
      console.log("Generating base report");
    }
  }
  class PDFReport extends Report {
    generate() {
      super.generate();
      console.log("Exporting as PDF");
    }
  }
  class ExcelReport extends Report {
    generate() {
      super.generate();
      console.log("Exporting as XLSX");
    }
  }
  new PDFReport().generate();
  new ExcelReport().generate();
}

// ==========================================================
// 5. Types of Inheritance in JavaScript
// ==========================================================

// S5.Q1 (Fix: single parent `class Z extends Y`; Output: X)
{
  class X {
    showX() {
      console.log("X");
    }
  }
  class Y extends X {
    showY() {
      console.log("Y");
    }
  }
  class Z extends Y {
    showZ() {
      console.log("Z");
    }
  }
  const obj = new Z();
  obj.showX();
}

// S5.Q2 (Output: Power ON / Booting OS / Laptop folded)
{
  class Machine {
    power() {
      console.log("Power ON");
    }
  }
  class Computer extends Machine {
    boot() {
      console.log("Booting OS");
    }
  }
  class Laptop extends Computer {
    fold() {
      console.log("Laptop folded");
    }
  }
  const l = new Laptop();
  l.power();
  l.boot();
  l.fold();
}

// S5.Q3: Single, multilevel, and hierarchical chains. Multiple `extends` is disallowed to avoid diamond ambiguity; use mixins or composition instead.

// S5.Q4:
{
  class Gadget {
    charge() {
      console.log("Charging gadget");
    }
  }
  class Phone extends Gadget {
    call() {
      console.log("Placing call");
    }
  }
  class SmartPhone extends Phone {
    browse() {
      console.log("Browsing web");
    }
  }
  const sp = new SmartPhone();
  sp.charge();
  sp.call();
  sp.browse();
}

// S5.Q5:
{
  class Document {
    open() {
      console.log("Opening document");
    }
  }
  class PDF extends Document {
    annotate() {
      console.log("Annotating PDF");
    }
  }
  class Word extends Document {
    format() {
      console.log("Formatting Word doc");
    }
  }
  const pdf = new PDF();
  const word = new Word();
  pdf.open();
  pdf.annotate();
  word.open();
  word.format();
}

// ==========================================================
// 6. Class vs Object
// ==========================================================

// S6.Q1 (Fix: use `new Camera(48)` and match `this.megapixels`; Output: 48)
{
  class Camera {
    constructor(megapixels) {
      this.megapixels = megapixels;
    }
  }
  const c1 = new Camera(48);
  console.log(c1.megapixels);
}

// S6.Q2 (Fix: class instances are not iterable; copy via `Object.assign` or clone helper; Output: Blue / Black)
{
  class Pen {
    constructor(color) {
      this.color = color;
    }
  }
  const p1 = new Pen("Blue");
  const p2 = Object.assign(Object.create(Object.getPrototypeOf(p1)), p1);
  p2.color = "Black";
  console.log(p1.color);
  console.log(p2.color);
}

// S6.Q3: Class defines structure/methods once; each object allocates its own instance property storage. Yes, because each `new` creates a distinct object.

// S6.Q4:
{
  class Watch {
    constructor(brand, type) {
      this.brand = brand;
      this.type = type;
    }
    show() {
      console.log(`${this.brand} - ${this.type}`);
    }
  }
  new Watch("Titan", "analog").show();
  new Watch("Casio", "digital").show();
  new Watch("Apple", "digital").show();
}

// S6.Q5:
{
  class Scoreboard {
    constructor() {
      this.score = 0;
    }
    addPoints(points) {
      this.score += points;
    }
    getScore() {
      return this.score;
    }
  }
  const teamA = new Scoreboard();
  const teamB = new Scoreboard();
  teamA.addPoints(15);
  teamB.addPoints(5);
  console.log("Team A:", teamA.getScore(), "Team B:", teamB.getScore());
}