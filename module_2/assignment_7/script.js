'use strict';

// Function with parameter
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

// Ask user
const sides = Number(prompt('Enter number of sides:'));

const list = document.getElementById('list');

let result;

do {
    result = rollDice(sides);

    const li = document.createElement('li');
    li.textContent = result;
    list.appendChild(li);

} while (result !== sides);