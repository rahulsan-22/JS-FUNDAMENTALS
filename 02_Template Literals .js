//!Template Literals
// ES6
// are used to create strings using backticks ``
const user = `Monty`;
console.log(user) //Monty

//!Advantages:

//*1)Supports Interpolation using ${}
//allow to write expression inside string
const subject = "Python";
const duration = 90;
console.log(`My name is ${user} i teach ${subject} in ${duration + 5} days`)

//*2)Supports Multi-Line String
console.log(`
Hi 
Everyone 
How 
are 
you
?
`)