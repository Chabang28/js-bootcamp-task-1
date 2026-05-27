// Exercise 1: Temperature Check

let temperature = 18;

if (temperature < 0) {
    console.log("It's freezing!");
} else if (temperature >= 0 && temperature <= 15) {
    console.log("It's cold.");
} else if (temperature >= 16 && temperature <= 25) {
    console.log("It's mild.");
} else {
    console.log("It's warm.");
}


// Re-write using switch statement

switch (true) {
    case (temperature < 0):
        console.log("It's freezing!");
        break;

    case (temperature >= 0 && temperature <= 15):
        console.log("It's cold.");
        break;

    case (temperature >= 16 && temperature <= 25):
        console.log("It's mild.");
        break;

    default:
        console.log("It's warm.");
}


// Exercise 2: Divisibility Check

let number = 6;

if (number % 2 === 0 && number % 3 === 0) {
    console.log("Divisible by both.");
} else if (number % 2 === 0) {
    console.log("Divisible by 2.");
} else if (number % 3 === 0) {
    console.log("Divisible by 3.");
} else {
    console.log("Not divisible by 2 or 3.");
}


// Re-write using switch statement

switch (true) {
    case (number % 2 === 0 && number % 3 === 0):
        console.log("Divisible by both.");
        break;

    case (number % 2 === 0):
        console.log("Divisible by 2.");
        break;

    case (number % 3 === 0):
        console.log("Divisible by 3.");
        break;

    default:
        console.log("Not divisible by 2 or 3.");
}


// Exercise 3: For Loops

// Print numbers from 1 to 10

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Print even numbers between 1 and 20

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// Sum numbers from 1 to 100

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum:", sum);


// Print array elements

const numbers1 = [1, 2, 3, 4, 5];

for (let i = 0; i < numbers1.length; i++) {
    console.log(numbers1[i]);
}


// Find the largest number

const numbers2 = [3, 7, 2, 5, 10, 6];

let largest = numbers2[0];

for (let i = 1; i < numbers2.length; i++) {
    if (numbers2[i] > largest) {
        largest = numbers2[i];
    }
}

console.log("Largest Number:", largest);


// Exercise 4: While Loops

let count1 = 1;

while (count1 <= 10) {
    console.log(count1);
    count1++;
}


let count2 = 1;

while (count2 <= 20) {
    if (count2 % 2 === 0) {
        console.log(count2);
    }
    count2++;
}


let num = 1;
let total = 0;

while (num <= 100) {
    total += num;
    num++;
}

console.log("Total Sum:", total);


let multiple = 1;

while (multiple < 50) {
    if (multiple % 5 === 0) {
        console.log(multiple);
    }
    multiple++;
}


// Exercise 5: Do While Loops

let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 10);


let number1 = 1;
let totalSum = 0;

do {
    totalSum += number1;
    number1++;
} while (number1 <= 100);

console.log("Total Sum:", totalSum);


// Prompt example

let userInput;

do {
    userInput = 12;
    console.log("Entered Number:", userInput);
} while (userInput <= 10);


// Guessing game

let secretNumber = 7;
let guess;

do {
    guess = 7;
    console.log("Guess:", guess);
} while (guess !== secretNumber);

console.log("Correct Guess!");
