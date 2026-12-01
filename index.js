// 1-masala ---------->

// function getFirstValueAndAddToArray(arr) {
//   let result = [];
  
//   for (let i = 1; i < arr.length; i++) {
//     result.push(arr[i]);
//   }
  
//   result.push(arr[0]);
//   return result;
// }

// console.log(getFirstValueAndAddToArray([1, 2, 3]));      
// console.log(getFirstValueAndAddToArray([80, 5, 100]));   
// console.log(getFirstValueAndAddToArray([-500, 0, 50]));  


// 2-masala ---------->

// function makePair(num1, num2) {
//   let sum = num1 + num2;
//   return [num1, num2, sum];
// }

// console.log(makePair(1, 2));    
// console.log(makePair(51, 21));  
// console.log(makePair(5, 215));  


// 3-masala --------->

// function incrementItems(arr) {
//   let result = [];
  
//   for (let i = 0; i < arr.length; i++) {
//     result.push(arr[i] + 1);
//   }
  
//   return result;
// }

// console.log(incrementItems([0, 1, 2, 3]));     
// console.log(incrementItems([2, 4, 6, 8]));     
// console.log(incrementItems([-1, -2, -3, -4])); 

// 4-masala -------->

// function checkNumber(text) {
//   let numStr = "";
  
//   for (let i = 0; i < text.length; i++) {
//     if (text[i] >= "0" && text[i] <= "9") {
//       numStr += text[i];
//     }
//   }
  
//   if (Number(numStr) > 10) {
//     return true;
//   } else {
//     return false;
//   }
// }

// console.log(checkNumber("Zip codes consist of 5 consecutive digits")); 
// console.log(checkNumber("There are 15 apples")); 


// 5-masala --------->

// function stringToWords(text) {
//   let words = [];
//   let currentWord = "";
  
//   for (let i = 0; i < text.length; i++) {
//     if (text[i] !== " ") {
//       currentWord += text[i];
//     } else {
//       if (currentWord !== "") {
//         words.push(currentWord);
//         currentWord = "";
//       }
//     }
//   }
  
 
//   if (currentWord !== "") {
//     words.push(currentWord);
//   }
  
//   return words;
// }

// console.log(stringToWords("Solve programming problems in Javascript or TypeScript!"));


// 6-masala --------->

// function factorial(n) {
//   let result = 1;

//   for (let i = 1; i <= n; i++) {
//     result = result * i;
//   }

//   return result;
// }

// console.log("factorial(5) result:", factorial(5)); 


// 7-masala -------->

// function mostFrequentChar(str) {
//   let counts = {};

//   for (let i = 0; i < str.length; i++) {
//     let m = str[i];
//     if (counts[m]) {
//       counts[m] = counts[m] + 1;
//     } else {
//       counts[m] = 1;
//     }
//   }

//   let maxChar = "";
//   let maxCount = 0;

//   for (let key in counts) {
//     if (counts[key] > maxCount) {
//       maxCount = counts[key];
//       maxChar = key;
//     }
//   }

//   return maxChar;
// }

// console.log(mostFrequentChar("javascript")); 


// 8-masala --------->

// function removeVowels(str) {
//   let vowels = "aeiouAEIOU";
//   let result = "";

//   for (let i = 0; i < str.length; i++) {
//     let ch = str[i];
//     let isVowel = false;

//     for (let j = 0; j < vowels.length; j++) {
//       if (ch === vowels[j]) {
//         isVowel = true;
//         break;
//       }
//     }

//     if (!isVowel) {
//       result = result + ch;
//     }
//   }

//   return result;
// }

// console.log(removeVowels("Hello World")); 


// 9-masala --------->

// function minSumPair(arr) {
//   let minSum = arr[0] + arr[1];

//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       let currentSum = arr[i] + arr[j];
//       if (currentSum < minSum) {
//         minSum = currentSum;
//       }
//     }
//   }

//   return minSum;
// }

// console.log(minSumPair([3, 8, 5, 2, 7])); 


// 10-masala -------->


// function countArrayElements(arr) {
//   let counts = {};

//   for (let i = 0; i < arr.length; i++) {
//     let item = arr[i];
//     if (counts[item]) {
//       counts[item] = counts[item] + 1;
//     } else {
//       counts[item] = 1;
//     }
//   }

//   return counts;
// }

// let arr = ['A', 'B', 'C', 'B', true, true, false];
// console.log(countArrayElements(arr)); 
