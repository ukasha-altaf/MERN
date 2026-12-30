// // // // // ////Normal Function
// // // // // function greet(name) {
// // // // // return "Hello " + name;

// // // // // /// Function Expession
// // // // // //-const greet = function (name) {
// // // // // return "Hello " + name;

// // // // // //arrow function
// // // // const greet = (name) =>{
// // // // return "Hello " + name;
// // // // };

// // // // //single parameter
// // // // const square = (n) => n * n;
// // // // const add = (a, b) => a+b ;

// // // // // console. log(square(2));
// // // // // console. log(square(3));
// // // // console.log (add(3,4));

// // // // 1km=20RS

// // // const deliverycharges =(km) => km*20;
// // // console.log(deliverycharges(15));


// // function order(item, quantity =1) {
// // console.log(item +" x "+ quantity);
// // }
// // order("Burger", 3); // Burger x 3
// // order("Pizza"); // Pizza x 1


// //rest parmeter
// const showNumber = (...numbers) =>{
// console.log("Number: ", numbers);
// };
// showNumber(2, 3, 4, 5, 6);


function totalMarks( ... marks) {
let total = 0;

for (let mark of marks) {
total += mark;
}
return total;
}
console.log(totalMarks(80, 70, 90)); // 240