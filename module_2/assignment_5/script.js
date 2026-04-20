'use strict';

const numbers = [];

while (true) {
    const input = Number(prompt('Enter a number:'));

    // Check if already exists
    if (numbers.includes(input)) {
        console.log('Number already entered. Stopping...');
        break;
    }

    numbers.push(input);
}

// Sort ascending
numbers.sort((a, b) => a - b);

// Print result
console.log('Numbers in ascending order:');
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}