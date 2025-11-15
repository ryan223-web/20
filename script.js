// Simple Multiplication Operations using Functions and Parameters

// Function 1: Basic multiplication of two numbers
function multiply(a, b) {
  return a * b;
}

// Function 2: Multiply three numbers
function multiplyThree(a, b, c) {
  return a * b * c;
}

// Function 3: Multiply an array of numbers
function multiplyArray(numbers) {
  let result = 1;
  for (let i = 0; i < numbers.length; i++) {
    result *= numbers[i];
  }
  return result;
}

// Function 4: Multiply two numbers and add a bonus
function multiplyWithBonus(a, b, bonus = 0) {
  return (a * b) + bonus;
}

// Function 5: Multiply and return as a formatted string
function multiplyFormatted(a, b) {
  const result = a * b;
  return `${a} × ${b} = ${result}`;
}

// Test Cases - Demonstrating function usage
console.log("=== Simple Multiplication Operations ===\n");

// Test 1: Basic multiplication
console.log("Test 1: Basic Multiplication");
console.log(multiply(5, 3));           // Output: 15
console.log(multiply(10, 7));          // Output: 70
console.log(multiply(2.5, 4));         // Output: 10

// Test 2: Multiply three numbers
console.log("\nTest 2: Multiply Three Numbers");
console.log(multiplyThree(2, 3, 4));   // Output: 24
console.log(multiplyThree(5, 5, 2));   // Output: 50

// Test 3: Multiply array of numbers
console.log("\nTest 3: Multiply Array of Numbers");
console.log(multiplyArray([2, 3, 4])); // Output: 24
console.log(multiplyArray([5, 2, 3, 2])); // Output: 60

// Test 4: Multiply with bonus parameter
console.log("\nTest 4: Multiply with Bonus (Default Parameter)");
console.log(multiplyWithBonus(5, 4));           // Output: 20 (no bonus)
console.log(multiplyWithBonus(5, 4, 10));       // Output: 30 (with bonus)

// Test 5: Formatted multiplication string
console.log("\nTest 5: Formatted Multiplication");
console.log(multiplyFormatted(7, 8));   // Output: 7 × 8 = 56
console.log(multiplyFormatted(12, 3));  // Output: 12 × 3 = 36
