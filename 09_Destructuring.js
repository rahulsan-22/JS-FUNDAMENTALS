//!Destructuring
// Destructuring was introduced in ES6.
// It allows us to extract values from arrays and objects
// and store them into variables in a cleaner way.

//!Array Destructuring
// Extract values based on POSITION (index).

//*Example 1
let random = ["Chai", "Biscuit", "MaskaBun", "Boost", "Coffee"];
let [r1,r2,r3,r4,r5] = random
console.log(r1) //Chai
console.log(r2) //Biscuit
console.log(r3) //MaskaBun
console.log(r4) //Boost
console.log(r5) //Coffee

//!Skipping Values

//*Example 2
let stuff = ["Laptop", "Books", "Plate", "Soap", "Towel"];
let [,s1,,s2] = stuff
console.log(s1) //Books
console.log(s2) //Soap

//!Nested Array Destructuring

//*Example 3
let nestedArray = ["Chair", "Door", ["AC", ["Mic", ["Pen"]]]];
let [, , [, [, [pen]]]] = nestedArray
console.log(pen);

//*Example 4
let numbers = [1, 2, [3, [4, 5, [6, [8, 9, [10, [11, [12]]]]]]]];
let [, , [, [, , [, [, , [n1, [, [n2]]]]]]]] = numbers
console.log(n1)
console.log(n2)

//!Object Destructuring
// Extract values based on PROPERTY NAMES.

//*Example 1
let food = {
  name: "Chicken Juicy Mandi",
  place: "Elite Mandi",
  price: 320
};
let { name, place, price } = food
console.log(name) //Chicken Juicy Mandi
console.log(place) //Elite Mandi
console.log(price) //320

//!Renaming Variables

//*Example 2
let movie = {
  title: "Peddi",
  actor: "Ramcharan",
  actress: "Jahnvi Kapoor",
  rating: 2.5
};

let { actor: hero, actress: heroine } = movie
console.log(hero)
console.log(heroine)

//!Nested Object Destructuring

//*Example 3
let drinks = {
  day: "Sunday",
  place: {
    area: "Chaitanyapuri",
    location: {
      floor: 4,
      room: 2
    }
  }
};
let { day, place: { location: { room } } } = drinks
console.log(day) //Sunday
console.log(room) //2

//!Mixed Destructuring
// Combination of Array and Object Destructuring.
let bioData = {
  name: "Monty",
  skills: {
    extraCurricular: ["Singing", "Dancing", "Cricket"],
    technical: [
      {
        frontend: ["Html", "Css", "Js", ["ReactJs", ["Redux"]]]
      }
    ]
  }
};
let { skills: { extraCurricular: [, d1], technical: [{ frontend: [, , , [r1]] }] } } = bioData
console.log(d1)
console.log(r1)

//!Summary
/*
Array Destructuring
--------------------
Based on Position

Object Destructuring
--------------------
Based on Property Name

Nested Destructuring
--------------------
Used to extract deeply nested values

*/


//!Points

//*Destructuring was introduced in ES6.
//*Array Destructuring works based on index position.
//*Object Destructuring works based on property names.
//*Values can be skipped in Array Destructuring.
//*Variables can be renamed in Object Destructuring.
//*Rest Operator can collect remaining values.
//*Destructuring is heavily used in React.


