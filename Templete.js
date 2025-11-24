// Template Literals & Shorthands Assignment

// a) Using Template Literals
const username = "Ekambari";
const course = "JavaScript";
console.log(`Hello ${username}, welcome to the ${course} course!`);


// b) Convert object to shorthand syntax
const name = "Sam";
const age = 21;

const student = {
  name,
  age,
  greet() {
    console.log("Hello");
  }
};

student.greet();


// c) Arrow function shorthand (implicit return)
const getFullName = (first, last) => `${first} ${last}`;

console.log(getFullName("Sam", "Wilson")); // Test Output
