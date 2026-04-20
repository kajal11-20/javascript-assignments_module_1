'use strict';

// Ask number of participants
const count = Number(prompt('Enter number of participants:'));

const names = [];

// Ask names
for (let i = 0; i < count; i++) {
    const name = prompt('Enter name:');
    names.push(name);
}

// Sort alphabetically
names.sort();

// Get list element
const list = document.getElementById('list');

// Print to HTML
for (let i = 0; i < names.length; i++) {
    const li = document.createElement('li');
    li.textContent = names[i];
    list.appendChild(li);
}