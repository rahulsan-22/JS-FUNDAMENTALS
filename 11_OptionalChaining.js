//!Optional Chaining Operator (?.)
// Optional Chaining was introduced in ES2020.
// It is used to safely access properties of an object.
// If a property does not exist, it returns undefined
// instead of throwing an error.

//*Syntax
// object?.property

// If object exists → access property.
// If object is null or undefined → return undefined.


//!Example
let user = {
  name: "Gayatri",
  address: {
    place: "Chaitanyapuri",
    pincode: 500035
  }
}

//*Explanation

// *Without Optional Chaining:
console.log(user.address.place.area.landmark) //Uncaught TypeError: Cannot read properties of undefined (reading 'landmark')
//*With Optional Chaining:
console.log(user?.address?.place?.area?.landmark) //undefined
