/* ---------- String Manipulation Functions ---------- */

// Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
    return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/* ---------- Array Functions ---------- */

// Find Maximum and Minimum
function findMax(numbers) {
    return Math.max(...numbers);
}

function findMin(numbers) {
    return Math.min(...numbers);
}

// Sum of Array
function sumArray(numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

/* ---------- Mathematical Functions ---------- */

// Factorial
function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Fibonacci Sequence
function fibonacci(terms) {
    const sequence = [];
    for (let i = 0; i < terms; i++) {
        if (i < 2) {
            sequence.push(i);
        } else {
            sequence.push(sequence[i - 1] + sequence[i - 2]);
        }
    }
    return sequence;
}

/* ---------- Level 1: Bitwise Operations ---------- */

function bitwiseAND(a, b) {
    return a & b;
}

function bitwiseOR(a, b) {
    return a | b;
}

function bitwiseXOR(a, b) {
    return a ^ b;
}

/* ---------- Level 2: A Redundant Function ---------- */

function redundant(str) {
    return function () {
        return str;
    };
}

/* ---------- Level 3: Get Notes Distribution ---------- */

function getNotesDistribution(students) {
    const validNotes = [1, 2, 3, 4, 5];

    return students
        .flatMap(student => student.notes)
        .filter(note => validNotes.includes(note))
        .reduce((distribution, note) => {
            distribution[note] = (distribution[note] || 0) + 1;
            return distribution;
        }, {});
}

/* ---------- Demo / Console Output ---------- */

console.log('Reverse String:', reverseString('hello world'));
console.log('Count Characters:', countCharacters('hello world'));
console.log('Capitalize Words:', capitalizeWords('hello world'));

console.log('Find Max:', findMax([3, 7, 1, 9, 4]));
console.log('Find Min:', findMin([3, 7, 1, 9, 4]));
console.log('Sum of Array:', sumArray([3, 7, 1, 9, 4]));
console.log('Filter Array (even numbers):', filterArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0));

console.log('Factorial of 5:', factorial(5));
console.log('Is 17 Prime?', isPrime(17));
console.log('Is 18 Prime?', isPrime(18));
console.log('Fibonacci (8 terms):', fibonacci(8));

console.log('Bitwise AND (7, 12):', bitwiseAND(7, 12));
console.log('Bitwise OR (7, 12):', bitwiseOR(7, 12));
console.log('Bitwise XOR (7, 12):', bitwiseXOR(7, 12));

const f1 = redundant('apple');
console.log('Redundant:', f1());

console.log('Notes Distribution:', getNotesDistribution([
    { name: 'Steve', notes: [5, 5, 3, -1, 6] },
    { name: 'John', notes: [3, 2, 5, 0, -3] }
]));
