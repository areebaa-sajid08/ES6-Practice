// A template literal in javascript is a special way to create strings using backticks ( ` ) instead of single ' ' or " " quotes.
// Template literals are ES6 string syntax

let userName = "Areeba Sajid";
let city = "Karachi";
let education = "Intermediate";
let num = 5
//using string method;
console.log("Welcome " + userName + ", You are live in " + city + " and your education is " + education + ": my lucky number is " + num*2 + ".");

//now using template literals is easy to connect variables and text

console.log(`Welcome ${userName}, you are live in ${city} and your education is ${education}; and my lucky number is ${num +3}.`);


//Tagged Template Literals
function greet(s,n,c){
    return s[0] + n.toUpperCase()
}
console.log(greet`Hello ${userName}`);
