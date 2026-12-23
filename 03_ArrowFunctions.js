//! Arrow Functions
// ES6 (2015)
// provider shorter syntax of creating functions
// doesnt have function keyword as well as function name
// are used in modern js and react applications

//*Example 1: (Normal Arrow Function)
const arrow1 = () => {
  console.log("Normal Arrow Function")
}
arrow1()

//*Example 2: (Parameterized Arrow Function)
const arrow2 = (x, y) => {
  console.log(x + y);
}
arrow2(10, 20)
arrow2(10)

//*Example 3: (Explicit Return Arrow Function)
// To return a value if we use return keyword
const arrow3 = () => {
  return "Hello";
}
console.log(arrow3())

//*Example 4: (Implicit Return Arrow Function)
// To return a value if we dont use return keyword
// Single line expressions
// remove {} and return keyword
const arrow4 = () => "Hello";
console.log(arrow4())

//*Example 5: (Single Parameter)
// Skip Parenthisis for parameters
const arrow5 = msg => msg
console.log(arrow5("Wake Up Guys 😴"))

//*Example 6: (No Parameter)
// Skip Parenthisis and replace it with underscore.
const arrow6 = _ => {
  let a = 2;
  let b = 2;
  return a**b
}
console.log(arrow6())