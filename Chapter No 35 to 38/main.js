//1
// function showDateTime() {
//     document.write(new Date());
// }
// showDateTime();

//2
// function greetUser(firstName, lastName) {
//     document.write("Hello " + firstName + " " + lastName);
// }

// greetUser("Muhammad", "Yaseen");

//3
// function addNumbers(a, b) {
//     return a + b;
// }

// var sum = addNumbers(5, 7);
// document.write("Sum: " + sum);

//4
// function calculator(num1, num2, operator) {
//     if (operator === "+") return num1 + num2;
//     if (operator === "-") return num1 - num2;
//     if (operator === "*") return num1 * num2;
//     if (operator === "/") return num1 / num2;
// }

// document.write("Result: " + calculator(10, 5, "*"));

//5
// function square(num) {
//     return num * num;
// }

// document.write(square(6));

//6function factorial(num) 
// {
//     var fact = 1;
//     for (var i = 1; i <= num; i++) {
//         fact *= i;
//     }
//     return fact;
// }

// document.write(factorial(5));

//7
// function counting(start, end) {
//     for (var i = start; i <= end; i++) {
//         document.write(i + "<br>");
//     }
// }

// counting(1, 10);

//8
// function calculateHypotenuse(base, perpendicular) {

//     function calculateSquare(x) {
//         return x * x;
//     }

//     var hypotenuse = Math.sqrt(
//         calculateSquare(base) + calculateSquare(perpendicular)
//     );

//     return hypotenuse;
// }

// document.write("Hypotenuse: " + calculateHypotenuse(3, 4));

//9
//1)
// function area(width, height) {
//     return width * height;
// }

// document.write(area(5, 10));

//2)
// var w = 7;
// var h = 4;

// document.write(area(w, h));

//10
// function isPalindrome(str) {
//     var reversed = str.split("").reverse().join("");
//     return str === reversed;
// }

// document.write(isPalindrome("madam"));

//11
// function titleCase(str) {
//     var words = str.split(" ");
//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i][0].toUpperCase() + words[i].slice(1);
//     }
//     return words.join(" ");
// }

// document.write(titleCase("the quick brown fox"));

//12
// function longestWord(str) {
//     var words = str.split(" ");
//     var longest = "";

//     for (var i = 0; i < words.length; i++) {
//         if (words[i].length > longest.length) {
//             longest = words[i];
//         }
//     }
//     return longest;
// }

// document.write(longestWord("Web Development Tutorial"));

//13
// function countLetter(str, letter) {
//     var count = 0;

//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// }

// document.write(countLetter("JSResourceS.com", "o"));


//15
// function calcCircumference(radius) {
//     var circumference = 2 * Math.PI * radius;
//     document.write("The circumference is " + circumference.toFixed(2) + "<br>");
// }

// function calcArea(radius) {
//     var area = Math.PI * radius * radius;
//     document.write("The area is " + area.toFixed(2));
// }

// calcCircumference(5);
// calcArea(5);
