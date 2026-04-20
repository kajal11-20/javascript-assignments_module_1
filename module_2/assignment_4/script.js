'use strict';

const numbers = [];

while (true) {
    const input = Number(prompt('Enter a number (0 to stop):'));

    if (input === 0) {
        break;
    }

    numbers.push(input);
}

// Sort descending
numbers.sort((a, b) => b - a);

// Print to console
console.log('Numbers from largest to smallest:');
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}