// Завдання 1
const values = [11, 22, 33, 44, 55, 66, 77, 88, 99, 110];

// Завдання 2
values.forEach(function(val) {
    console.log(val);
});

// Завдання 3
const valuesTripled = values.map(function(val) {
    return val * 3;
});

console.log(valuesTripled);

// Завдання 4
const greaterThanFifty = values.filter(function(val) {
    return val > 50;
});

console.log(greaterThanFifty);

// Завдання 5
const total = values.reduce(function(acc, val) {
    return acc + val;
}, 0);

console.log(total);

// Завдання 6
const hasGreaterThanHundred = values.some(function(val) {
    return val > 100;
});

console.log(hasGreaterThanHundred);
