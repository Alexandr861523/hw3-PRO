//hw 3.1
console.log(typeof 45);
console.log(typeof 3.14);

console.log(typeof "343");

console.log(typeof true);

console.log(typeof null);
console.log(typeof { name: "John" });

console.log(typeof undefined);
console.log(typeof y);

console.log(typeof Symbol("id"));

// hw 3.2

const name = "Alex";
const age = 45;
const city = "Kyiv";

const message = `My name is ${name}, I am ${age} years old and I live in ${city}.`;
console.log(message);

let userName = prompt("Enter your name:");
let userAge = prompt("Enter your age:");
let userCity = prompt("Enter your city:");
let helloMessage = `Hello, my name is ${userName}, I am ${userAge} years old and I live in ${userCity}.`;
console.log(helloMessage);

// hw 3.3

let allNumbers = 10369;
let floatNumber = allNumbers / 10000;
let a = Math.trunc(floatNumber);
let b = Math.trunc(allNumbers / 1000) % 10;
let c = Math.trunc(allNumbers / 100) % 10;;
let d = Math.trunc(allNumbers / 10) % 10;;
let e = allNumbers % 10;

let result = `${a} ${b} ${c} ${d} ${e}`;


console.log(result);
