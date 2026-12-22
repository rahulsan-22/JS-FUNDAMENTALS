//! var let and const
// are keywords used to declare a variable
// var (Older)
// let (Modern)
// const (Fixed Value)

//! Scope
// var - Global,Function
// let - Script,Block
// const - Script,Block

//! Can Re-declare?

//*var
// var breakfast = "Dosa";
// var breakfast = "Puri";
// console.log(breakfast); //Puri

//*let
// let type = "Masala";
// let type = "Onion";
// console.log(type); //Uncaught SyntaxError: Identifier 'type' has already been declared

//*const
// const price = 40;
// const price = 55;
// console.log(price); //Uncaught SyntaxError: Identifier 'price' has already been declared

//*Final Statements
// var - Possible
// let - Not Possible
// const - Not Possible

//! Can Re-Initialize?

//*var
// var biscuit = "Parle-G";
// biscuit = "Jim-Jam";
// console.log(biscuit) //Jim-Jam

//*let
// let price = 10;
// price = 20;
// console.log(price); //20

//*const
// const qty = 10;
// qty = 5;
// console.log(qty); //Uncaught TypeError: Assignment to constant variable.

//*Final Statements
// var - Possible
// let -  Possible
// const - Not Possible

//! Must Initiaize before declaration?

//*var
// var trainer;
// console.log(trainer); //undefined

//*let
// let subject;
// console.log(subject); //undefined

//*const
// const duration;
// console.log(duration); //Uncaught SyntaxError: Missing initializer in const declaration

//*Final Statements
// var - Possible
// let -  Possible
// const - Not Possible