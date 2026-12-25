//!Promise
// A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

//*Why Promises?
// Promises help handle asynchronous tasks such as:
// - API Calls
// - Database Operations
// - File Reading
// - Timers

//!Promise States

//*1) Pending
// Initial state.
// Operation is still running.

//*2) Fulfilled
// Operation completed successfully.
// resolve() is executed.

//*3) Rejected
// Operation failed.
// reject() is executed.

//!Creating a Promise
let p = new Promise((resolve, reject) => {
  let plumCake = true;
  if (plumCake) {
    resolve("I trust you james sir that you'll definetly bring the plumcake")
  } else {
    reject("I knew that you'll not bring the plumcake")
  }
})
console.log(p)
console.log(typeof p)
//!Handling the Promise
p.then((res) => {
  console.log(res)
})
.catch((err) => {
  console.log(err)
})


//!Points:
//*Promise is an object.
//*Created using new Promise().
//*A Promise has 3 states: // Pending, Fulfilled, Rejected.
//*resolve() changes state to Fulfilled.
//*reject() changes state to Rejected.
//*then() handles success.
//*catch() handles failure.
//*typeof Promise object is "object".
//*Promises are used for asynchronous operations.
//*async/await is built on top of Promises.


