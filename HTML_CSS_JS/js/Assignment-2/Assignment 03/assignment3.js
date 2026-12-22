localStorage.setItem("age",25)
localStorage.setItem("isLoggedIn", true);

const age = Number(localStorage.getItem("age"));
const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

console.log(age, typeof age);
console.log(isLoggedIn, typeof isLoggedIn)