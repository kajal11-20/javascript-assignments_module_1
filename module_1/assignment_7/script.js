'use strict';

let diceCount = Number(prompt("Enter number of dice:"));

let sum = 0;

for (let i = 0; i < diceCount; i++) {
    let roll = Math.floor(Math.random() * 6) + 1;
    sum = sum + roll;
}

document.write("Sum of dice: " + sum);