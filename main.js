"use strict";

// Задание 1
function numbersBetween(min, max) {
  let result = '';

  for (let i = min; i <= max; i++) {
    result = result + i;

    if (i !== max) {
      result = result + ' ';
    }
  }

  return result;
}

console.log(numbersBetween(1, 5)); // "1 2 3 4 5"
console.log(numbersBetween(3, 7)); // "3 4 5 6 7"


// Задание 2
function reverseString(str) {
  let result = '';

  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }

  return result;
}

console.log(reverseString("hello")); // "olleh"
console.log(reverseString("JavaScript")); // "tpircSavaJ"


// Задание 3
function generateKey(keyLength, symbols) {
  let result = '';

  for (let i = 0; i < keyLength; i++) {
    let randIndex = Math.floor(Math.random() * symbols.length);
    result = result + symbols[randIndex];
  }

  return result;
}

const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
const key = generateKey(16, characters);
console.log(key);

const numbersOnly = '0123456789';
const numberKey = generateKey(25, numbersOnly);
console.log(numberKey);


// Задание 4 (по желанию)
function getPrimes(min, max) {
  let result = '';

  for (let num = min; num <= max; num++) {
    if (num < 2) {
      continue;
    }

    let isPrime = true;

    for (let d = 2; d < num; d++) {
      if (num % d === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      if (result !== '') {
        result = result + ' ';
      }
      result = result + num;
    }
  }

  return result;
}

console.log(getPrimes(2, 10));   // "2 3 5 7"
console.log(getPrimes(20, 41));  // "23 29 31 37 41"
