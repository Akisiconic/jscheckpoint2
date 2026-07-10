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
