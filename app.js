// 1 Declare and initialize an empty multidimensional array (Array of arrays)
var multiArray = [[], [], []];
console.log("Empty Multidimensional Array:",multiArray);

// 2 Declare and initialize a multidimensional array representing the given matrix
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

console.log("Matrix Array:---->",matrix);

// 3 Program to print numeric counting from 1 to 10
console.log("Counting from 1 to 10:");
for (var i = 1; i <= 10; i++) {
  console.log(i);
}

// 4 Multiplication Table Program (Using For Loop & User Input)


var tableNumber = +prompt("Enter a number to print its multiplication table:");
var tableLength = +prompt("Enter the length of the table:");

console.log("Multiplication Table of " + tableNumber);

for (var i = 1; i <= tableLength; i++) {
  console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
}

// 5 Print items of fruits array using for loop

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
  console.log("Element at index " + i + " is " + fruits[i]);
}

