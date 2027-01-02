
// Question 1: Describe Value
function describeValue(value) {
let valueType = typeof value;
let truthValue;

if (value) {
truthValue = "truthy";
} else {
truthValue = "falsy";
}

return valueType + " | " + truthValue;
}


// Question 2:  Bangladesh Weekend Machine
function getDayType(day) {
day = day.toLowerCase();

switch (day) {
case "friday":
case "saturday":
return "Weekend";

case "sunday":
case "monday":
case "tuesday":
case "wednesday":
case "thursday":
return "Working Day";

default:
return "Invalid Day";
}
}


// Question 3:  Username Gatekeeper
function validateUsername(username) {
if (username.length < 4) {
return "Too Short";
} else if (username.includes(" ")) {
return "No Space Allowed";
} else if (username.toLowerCase().includes("admin")) {
return "Reserved Word";
} else {
return "Available";
}
}


// Question 4:Dhaka CNG Fare Meter 
function getCngFare(distance, isNight = false, waitingMinutes = 0) {
let fare = 50;

if (distance > 2) {
fare = fare + (distance - 2) * 15;
}

fare = fare + waitingMinutes * 2;

if (isNight) {
fare = fare * 1.2;
}

return fare;
}


// Question 5: Run Chase Commentator
const getChaseVerdict = (target, scored, ballsLeft) => {
const runsNeeded = target - scored;

if (runsNeeded <= 0) {
return "Won";
} else if (ballsLeft <= 0) {
return "Lost";
}

const requiredRate = (runsNeeded / ballsLeft) * 6;
let verdict;

if (requiredRate <= 6) {
verdict = "Comfortable";
} else if (requiredRate <= 12) {
verdict = "Tough";
} else {
verdict = "Almost Impossible";
}

return `Need ${runsNeeded} runs in ${ballsLeft} balls | ${verdict}`;
};

// Problem 1: Swap Two Variables  [Easy]
// Description: Write a function that swaps the values of two variables without using a third variable.
// Example:
// Input: a = 5, b = 10Output: a = 10, b = 5
// Hint: Try using destructuring or arithmetic operators.



//*Day 1 — Variables, Data Types & Operators


//*destructuring
// function swap (x,y){
//     [x,y] = [x,y]
//     return (x,y)




function swap(x,y){
    [x, y] = [x, y]
    return(x,y)
}

console.log(swap(5,10))

//*arithmathic

// let a  = 5;
// let b = 10;


// a = a+b;
// b = a-b;
// a = a-b;

// console.log("a",a)
// console.log("b", b)








// *Problem 2: Check Even or Odd  [Easy]
// Description: Write a function isEven(n) that returns true if a number is even, and false if it is odd.
// Example:
// Input: 4  → Output: trueInput: 7  → Output: false
// Hint: Use the modulus (%) operator.


// function isEven(n){
//     return n % 2 ===0
// }

// console.log(isEven(4));
// console.log(isEven(7));
// console.log(isEven(10));




// *Problem 3: Find the Largest of Three Numbers  [Easy]
// Description: Write a function largest(a, b, c) that returns the largest of three numbers.
// Example:
// Input: 3, 7, 5  → Output: 7
// Hint: Use Math.max() or if-else conditions.


function largest(a,b,c){
    return Math.max(a,b,c)
}

console.log(largest(3,7,5))




// if-else


    function largestnum(a,b,c){
        if(a>=b, a>=c){
            return a
        }
            
        else if(b>= a , b>=c){
            return b
        }
        else {
            return c
        }
    }

    console.log(largestnum(10,20,30))





    //*Problem 4: Celsius to Fahrenheit  [Easy]
// Description: Write a function toFahrenheit(celsius) that converts a Celsius temperature to Fahrenheit.
// Example:
// Input: 0   → Output: 32Input: 100 → Output: 212
// Hint: Formula: (C × 9/5) + 32


// function toFahrenheit ( celsius){
//     return (celsius * 9/5)+32
// }

// console.log(toFahrenheit(100))

function toFahrenheit(celsius){
    return (celsius * 9/5) + 32
}


console.log(toFahrenheit(90))

//*Problem 5: Check Positive, Negative or Zero  [Easy]
// Description: Write a function checkSign(n) that returns 'positive', 'negative', or 'zero' based on the value of n.
// Example:
// Input: -5  → Output: 'negative'Input: 0   → Output: 'zero'
// Hint: Use if-else if-else statements.


function checkSign(n){
    if(n > 0){
        return "positive"
    }
    else if (n < 0){
        return "negative"
    }
    else{
        return "zero"
    }
}

console.log(checkSign(-5))
console.log(checkSign(0))
console.log(checkSign(10))


// *Day 2 — Strings & String Methods
 
// Problem 6: Reverse a String  [Easy]
// Description: Write a function reverseString(str) that returns the reverse of a given string.
// Example:
// Input: 'hello'   → Output: 'olleh'Input: 'world'   → Output: 'dlrow'


function reverseString(str){
    return str.split("").reverse().join("")
};


console.log(reverseString("hello"));

//for loop dea



function reverseString2(str){
    let reversed = "";


    for(let i = str.length-1; i >= 0; i--){
        reversed += str[i]

        
    }

return reversed

}

console.log(reverseString2("hello"))

 
//*Problem 7: Count Vowels in a String  [Easy]
// Description: Write a function countVowels(str) that counts and returns the number of vowels (a, e, i, o, u) in a string.
// Example:
// Input: 'hello'   → Output: 2Input: 'javascript' → Output: 3
// Hint: Use a loop or match() with a regular expression.


//for loop method


function countVowels(str){
    count = 0

    for(char of str.toLowerCase()){
       if("aeiou".includes(char)){
        count++
       }
    }
return count
}


// console.log(countVowels("Typescript"));


//: Alternative Method — match() + Regex

function countVowels2(str){
    const result = str.match(/[aeiou]/gi)

    return result? result.length: 0
}


console.log(countVowels2("typescript"))


//*Problem 8: Check Palindrome  [Easy]
// Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
// Example:
// Input: 'racecar'  → Output: trueInput: 'hello'    → Output: false
// Hint: Compare the string to its reverse.


function isPalindrome(str){
let reversed = str.split("").reverse().join("");


return str === reversed
}
console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("madam"));
console.log(isPalindrome("level"));



//*Problem 8: Check Palindrome  [Easy]
// Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
// Example:
// Input: 'racecar'  → Output: trueInput: 'hello'    → Output: false
// Hint: Compare the string to its reverse



function isPalindrome(str){
    const reversed = str.split("").reverse().join("");

    return str === reversed
}

console.log(isPalindrome("racecar"))



//for loop 


function isPalindrome2(str){
    let reversed = ""

    for(let i = str.length; i >= 0; i--){
        reversed+= str[i]
    }

    return str === reversed
}

console.log(isPalindrome2("bello"))

//pblem 9: Capitalize First Letter of Each Word  [Easy]
// Description: Write a function titleCase(str) that capitalizes the first letter of every word in a string.
// Example:
// Input: 'hello world'  → Output: 'Hello World'
// Hint: Use split(' '), map(), and join(' ').


function titleCase(str){
    return str.split(" ").map((word) =>
        word.charAt(0).toUpperCase()+ word.slice(1)).join(" ")
        
    
}

console.log(titleCase("hello world"));


//*Problem 10: Count Occurrences of a Character  [Easy]
// Description: Write a function countChar(str, char) that returns how many times a character appears in a string.
// Example:
// Input: 'banana', 'a'  → Output: 3
// Hint: Use split(char).length - 1 or a loop.



function countChar(str, char){
    return str.split(char).length-1
}


console.log(countChar("banana", "a" ))


//for loop methode

function countChar(str, char) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      count++;
    }
  }

  return count;
}

console.log(countChar("banana", "a"));
console.log(countChar("hello", "l"));



//Day 3 — Arrays & Array Methods
 
//*Problem 11: Find the Sum of an Array  [Easy]
// Description: Write a function sumArray(arr) that returns the sum of all numbers in an array.
// Example:
// Input: [1, 2, 3, 4, 5]  → Output: 15
// Hint: Use reduce() or a for loop.


function sumArray(arr) {
  return arr.reduce((sum, num) => {
    return sum + num;
  }, 0);
}

console.log(sumArray([1, 2, 3, 4, 5]));
console.log(sumArray([10, 20, 30]));
console.log(sumArray([5, 5, 5]));



function sumArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return sum;
}

console.log(sumArray([1, 2, 3, 4, 5]));


//*Problem 12: Find Maximum Value in Array  [Easy]
// Description: Write a function findMax(arr) that returns the largest number in an array without using Math.max().
// Example:
// Input: [3, 1, 7, 2, 9]  → Output: 9
// Hint: Loop through and track the largest value found.



function findMax(arr){
    return arr.reduce((max, num)=>{
        return num > max ? num : max

    })

}





console.log(findMax([3, 1, 7, 2, 9]));


function findMax2(arr){
    let max = arr[0]

    for(let i = 0; i< arr.length; i++){
        if(arr[0] > max){
            max = arr[i]
        }
    }
    return max
}


console.log(findMax([3, 1, 7, 2, 9]));
console.log(findMax([10, 50, 20]));
console.log(findMax([-10, -5, -20]));



//*Problem 13: Remove Duplicates from Array  [Easy]
// Description: Write a function removeDuplicates(arr) that returns a new array with duplicate values removed.
// Example:
// Input: [1, 2, 2, 3, 3, 4]  → Output: [1, 2, 3, 4]
// Hint: Use Set or filter() with indexOf().


function removeDuplicates(arr) {
  return [...new Set(arr)];
}



console.log(removeDuplicates([1, 2, 2, 3, 3, 4]));
// Output: [1, 2, 3, 4]

//*Problem 14: Flatten a Nested Array  [Medium]
// Description: Write a function flattenArray(arr) that flattens one level of a nested array.
// Example:
// Input: [1, [2, 3], [4, 5]]  → Output: [1, 2, 3, 4, 5]
// Hint: Use flat() or reduce() with concat().
function flattenArray(arr) {
  return arr.flat();
}

console.log(flattenArray([1, [2, 3], [4, 5]]));

// Output: [1, 2, 3, 4, 5]






 //second method

 function flattenArray2(arr){
    return arr.reduce((acc,current) => acc.concat(current),[]);

 }

 const inputnum = [4, [5,6], [7,8]];

 console.log(flattenArray2(inputnum))


 //*Problem 15: Chunk an Array  [Medium]
// Description: Write a function chunkArray(arr, size) that splits an array into chunks of a given size.
// Example:
// Input: [1,2,3,4,5], 2  → Output: [[1,2],[3,4],[5]]
// Hint: Use a while loop with slice().
function chunkArray(arr, size) {
  if (size <= 0) return []; // Edge case: prevent infinite loop

  const result = [];
  let i = 0;

  while (i < arr.length) {
    result.push(arr.slice(i, i + size));
    i += size;
  }

  return result;
}

// Example usage:
console.log(chunkArray([1, 2, 3, 4, 5], 2));
// Output: [[1, 2], [3, 4], [5]]



 
//*Day 4 — Objects & Loops
 
//Problem 16: Count Object Properties  [Easy]
// Description: Write a function countProperties(obj) that returns the number of properties in an object.
// Example:
// Input: {a: 1, b: 2, c: 3}  → Output: 3
// Hint: Use Object.keys().length.


function countProperties(obj) {
  return Object.keys(obj).length;
}

// Example
console.log(countProperties({ a: 1, b: 2, c: 3 })); // 3



function countPropertiesLoop(obj) {
  let count = 0;
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      count++;
    }
  }
  return count;
}

//Problem 17: Merge Two Objects  [Easy]
// Description: Write a function mergeObjects(obj1, obj2) that merges two objects into one. If keys conflict, the second object's values win.
// Example:
// Input: {a:1}, {b:2}  → Output: {a:1, b:2}
// Hint: Use the spread operator or Object.assign().


function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// Example
console.log(mergeObjects({ a: 1 }, { b: 2 })); // { a: 1, b: 2 }
console.log(mergeObjects({ a: 1, b: 2 }, { b: 99, c: 3 })); // { a: 1, b: 99, c: 3 }


//Alternative
function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}


//8Problem 18: FizzBuzz  [Easy]
// Description: Write a function fizzBuzz(n) that prints numbers from 1 to n. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', multiples of both print 'FizzBuzz'.
// Example:
// Input: 15Output: 1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz
// Hint: Check divisibility with the % operator in the right order.


function fizzBuzz(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      result.push('FizzBuzz');
    } else if (i % 3 === 0) {
      result.push('Fizz');
    } else if (i % 5 === 0) {
      result.push('Buzz');
    } else {
      result.push(i);
    }
  }

  console.log(result.join(','));
}

fizzBuzz(15);
// Output: 1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz


//*Problem 19: Invert an Object  [Easy]
// Description: Write a function invertObject(obj) that swaps the keys and values of an object.
// Example:
// Input: {a: 1, b: 2}  → Output: {1: 'a', 2: 'b'}
// Hint: Use Object.entries() and reduce().


function invertObject(obj) {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    acc[value] = key;
    return acc;
  }, {});
}

// Example
console.log(invertObject({ a: 1, b: 2 })); // { '1': 'a', '2': 'b' }


//*Problem 20: Find Duplicate Values in Array of Objects  [Medium]
// Description: Given an array of objects, write a function findDuplicateNames(arr) that returns names that appear more than once.
// Example:
// Input: [{name:'Ali'},{name:'Sara'},{name:'Ali'}]Output: ['Ali']
// Hint: Use a frequency map (object) to count occurrences.
function findDuplicateNames(arr) {
  const counts = {};
  const duplicates = [];

  for (const item of arr) {
    if (!item || typeof item.name !== "string") continue;
    counts[item.name] = (counts[item.name] || 0) + 1;
  }

  for (const [name, count] of Object.entries(counts)) {
    if (count > 1) {
      duplicates.push(name);
    }
  }

  return duplicates;
}

// Example
const input = [{ name: "Ali" }, { name: "Sara" }, { name: "Ali" }];
console.log(findDuplicateNames(input)); // ['Ali']


//*Problem 21: Factorial (Recursive)  [Easy]
// Description: Write a recursive function factorial(n) that returns the factorial of a non-negative integer n.
// Example:
// Input: 5  → Output: 120 (5×4×3×2×1)Input: 0  → Output: 1
// Hint: Base case: factorial(0) = 1. Recursive case: n * factorial(n-1).
function factorial(n) {
  // Base case: 0! = 1 (and 1! = 1)
  if (n === 0) {
    return 1;
  }

  // Recursive case: n! = n * (n - 1)!
  return n * factorial(n - 1);
}

// Examples
console.log(factorial(5)); // Output: 120
console.log(factorial(0)); // Output: 1

 
//*Problem 22: Fibonacci Sequence  [Easy]
// Description: Write a function fibonacci(n) that returns the nth number in the Fibonacci sequence.
// Example:
// Input: 6  → Output: 8 (0,1,1,2,3,5,8...)
// Hint: Try both iterative and recursive approaches.


//1.iterative Approach (Recommended)
function fibonacci(n) {
  if (n < 0) throw new RangeError("n must be non-negative");
  if (n <= 1) return n;

  let prev = 0;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}


//2. Recursive Approaches
function fibonacciRecursive(n) {
  if (n < 0) throw new RangeError("n must be non-negative");
  if (n <= 1) return n;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}