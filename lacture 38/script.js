// // // What are Closures?
// // // . Lexical Scope
// // // . Outer Function Variables
// // // . Data Privacy
// // // . Function Factory
// // // . Real-world Examples

// // 1. Start with simple introduction
// // Inner Function + Outer Function Variables = Closure

// // 2) First explain scope
// // global, block, function

// // 3. Explain lexical scope
// // "Function apne surrounding area ke variables ko access kar sakta hai, based on where it is written in code."

// // function outer() {
// // let course = "MERN";

// function outer() {
// let course = "MERN";

// function inner() {
// console.log(course);
// }
// inner();
// }
// outer();

// 4. Now explain closure
// function outer() {
// let name = "Ali";

// function inner() {
// console.log(name);
// }
// return inner;
// }
// const myFunction = outer();

// myFunction();

// Inner Function + Outer Function Variables = Closure

// function createBankAccount() {
//   let balance = 1000;

//   return {
//     checkBalance: function () {
//       return balance;
//     },
//     deposit: function (amount) {
//       balance = balance + amount;
//       return balance;
//     },
//   };
// }

// const account = createBankAccount();

// console.log(account.checkBalance());
// console.log(account.deposit(500));



// //  discount calculator
// function createDiscount(discount) {
// return function (price) {
// return price - (price * discount) / 100;
// };
// }
// const studentDiscount = createDiscount(20);
// const specialDiscount = createDiscount(50);

// console.log(studentDiscount(1000));
// console.log(specialDiscount(1000));



// function setupButton(message) {
// const button = document.querySelector("#btn");

// button.addEventListener("click", function () {
// alert(message);
// });
// }
// setupButton("Welcome to JavaScript Closures");


function createApi(baseUrl) {
return function (endpoint) {
return baseUrl + endpoint;
};
}
const api = createApi("https://api.example.com");

console. log(api("/users"));
console. log(api("/products"));