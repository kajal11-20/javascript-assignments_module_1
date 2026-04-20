'use strict';

const dogs = [];

// Ask for 6 dog names
for (let i = 0; i < 6; i++) {
    const name = prompt('Enter dog name:');
    dogs.push(name);
}

// Sort reverse alphabetical
dogs.sort();
dogs.reverse();

// Get UL element
const list = document.getElementById('dogList');

// Print to HTML
for (let i = 0; i < dogs.length; i++) {
    const li = document.createElement('li');
    li.textContent = dogs[i];
    list.appendChild(li);
}