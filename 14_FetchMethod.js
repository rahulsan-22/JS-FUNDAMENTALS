//!Fetch()

//*Example 1:
async function fetchData1() {
  try {
    let res = await fetch("https://dummyjson.com/recipes")
    let {recipes} = await res.json()
    console.log(recipes)
  } catch (error) {
    console.log(error)
  }
}
fetchData1()

//*Example 2:
async function fetchData2() {
  try {
    let res = await fetch("https://dog.ceo/api/breeds/image/random")
    let { message } = await res.json()
    console.log(message)
  } catch (error) {
    console.log(error)
  }
}
fetchData2()