// 1. Write a function named reverseString that takes a string as input. COMPLETED

/* 
2. The function should: 
    ○ Return the string itself if it contains only one character (base case). 
    ○ Use recursion to reverse the string by concatenating the last character of the string with the result of the recursive call on the remaining part of the string (recursive case). 
*/

// 3. Test the function with various string inputs to verify its correctness. 

/* 
reverseString("hello"); // Outputs: "olleh" 
reverseString("recursion"); // Outputs: "noisrucer" 
reverseString("a"); // Outputs: "a" 
reverseString(""); // Outputs: "" 
*/

function reverseString(string) { // Created the function and have string identified within the ()
    if (string.length <= 1) return string; // To capture the only 1 character, the base case using .length
    const newString = reverseString(string.slice(1)) + string[0]; // This takes the letters and puts them at the end of the code, not by reversal but by using the pancake stack method
    return newString; // This returns the const of the code, no console log is inside the function
}
console.log(reverseString('hello'));
console.log(reverseString('recursion'));
console.log(reverseString('a'));
console.log(reverseString(''));

// Used lessons to research how to do the code the code
// Used prior notes to look up the .length and best way to catch the 1 character
// Used internet to dive deeper, and explain further on logic questions