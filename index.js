var myName = "John Carlo Laguit";

let myAge = "20";

const PI = 3.1416;

let isStudent = Number(myAge) < 25 ? true : false;

let person = {
    firstName: "John Carlo",
    lastName: "Laguit",
    address: {
        street: "Sunrise Village",
        city: "Davao City",
        region: "Davao del Sur"
    },
    hobbies: ["music", "gaming", "watching movies"]
};

let colors = ["red", "blue", "green", "blue", "yellow"];

let words = ["apple", "banana", "grape", "mango"];
let transformedWords = [];

for (let word of words) {
    let reversedWord = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversedWord += word[i];
    }
    transformedWords.push(reversedWord.toUpperCase());
}

console.log("Transformed Words:", transformedWords);

let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let filteredNumbers = [];
let count = 0;

for (let num of numbers) {
    if (num % 2 === 0 && num > 20) {
        filteredNumbers.push(num);
        count++;
    }
}

console.log(`Found ${count} numbers:`, filteredNumbers);
