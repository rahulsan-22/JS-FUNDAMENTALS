//!Async and Await
// async and await were introduced in ES2017.
// They provide a cleaner and more readable way to work with Promises.

//*Why async/await?
// Instead of using then() and catch(),
// we can write asynchronous code that looks
// similar to synchronous code.

//!Example 
let p = new Promise((resolve, reject) => {
  let plumCake = false;
  if (plumCake) {
    resolve("I trust you james sir that you'll definetly bring the plumcake")
  } else {
    reject("I knew that you'll not bring the plumcake")
  }
})
console.log(p)

async function handlePromise() {
  try {
    let res = await p
    console.log(res)
  } catch (error) {
    console.log(error)
  }
}
handlePromise()

//!Points
//*async and await were introduced in ES2017.
//*async function always returns a Promise.
//*await waits for a Promise to settle.
//*await can only be used inside async functions.
//*try block handles success.
//*catch block handles errors.
//*async/await is a cleaner alternative to then() and catch().
//*Used heavily for API calls in React applications.
