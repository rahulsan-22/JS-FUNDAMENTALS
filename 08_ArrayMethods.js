//!Array Methods: forEach(), map(), filter(), find()
// These are higher-order array methods introduced to simplify looping.
// They take a callback function as an argument.

//*Common Callback Parameters
// element -> Current value
// index   -> Current index
// array   -> Original array

// Syntax:
// array.method((element, index, array) => {})

let trainers = ["Monty", "Pavan", "Ajit"]
//!1) forEach(fn(element,index,array))
// Used to perform an action on each element of an array.
// It does NOT create a new array.
// It always returns undefined.
trainers.forEach((element, index, array) => {
  console.log(element+" 💥")
  console.log(element.length)
  console.log(element.at(0))
  console.log(element.toUpperCase())
console.log(index)
console.log(array)
})

//!2) map(fn(element,index,array))
// Used to transform each element.
// Creates and returns a NEW array.
// Original array remains unchanged.
trainers.map((element, index, array) => {
  console.log(element + " 💥")
  console.log(element.length)
  console.log(element.at(0))
  console.log(element.toUpperCase())
console.log(index)
console.log(array)
})


//!forEach() vs map()
// let num = [1, 2, 3]

//*Difference
// let output1 = num.forEach((ele) => {
//   return ele * 2
// })
// console.log(output1) //undefined

// let output2 = num.map((ele) => {
//   return ele * 2
// })
// console.log(output2) //[2,4,6]

/*
forEach()
-----------
Used for performing actions.
Returns undefined.
Does not create a new array.

map()
-----------
Used for transforming data.
Returns a new array.
Does not modify original array.
*/

let marks = [45, 25, 10, 36]

//!3) filter(fn(element,index,array))
// Used to select elements based on a condition.
// Returns a NEW array containing only matched elements.
let result1 = marks.filter((ele) => {
  return ele>25
})
console.log(result1) //[45,36]


//!4) find(fn(element,index,array))
// Used to find the FIRST matching element.
// Returns a single value, not an array.
let result2 = marks.find((ele) => {
  return ele>25
})
console.log(result2) //45


//*Difference

/*
filter()
-----------
Returns ALL matching elements.
Always returns an array.

find()
-----------
Returns FIRST matching element.
Returns a single value.
Stops searching after first match.
*/


//!Summary Table
/*
Method     Returns            Purpose
------------------------------------------------
forEach()  undefined          Perform action
map()      New Array          Transform data
filter()   New Array          Select data
find()     Single Value       Find first match
*/
