// Question 1
var x=Number(window.prompt("Enter a number:"));
console.log("5");

// Question 2
var x = Number(window.prompt("Enter a number:"));
if (x % 3 === 0 && x % 4 === 0) {
    console.log("Yes");
} 
else {
    console.log("No");
}

// Question 3
var y = Number(window.prompt("Please Enter the first number:"));
var z = Number(window.prompt("Please Enter the second number:"));
if (y > z) {
    console.log(y);
} else {
    console.log(z);
}

// Question 4
var a = Number(window.prompt("Enter a number:"));
if (a < 0) {
    console.log("negative");
} else {
    console.log("positive");
}

// Question 5
var d = Number(window.prompt("Enter the first number:"));
var b = Number(window.prompt("Enter the second number:"));
var c = Number(window.prompt("Enter the third number:"));
var max = d;
var min = d;
if (b > max) {
    max = b;
}
if (c > max) {
    max = c;
}
if (b < min) {
    min = b;
}
if (c < min) {
    min = c;
}
console.log("Max element = " + max);
console.log("Min element = " + min);

// Question 6
var h = Number(window.prompt("Enter a number:"));
if (h % 2 === 0) {
    console.log("even");
} else {
    console.log("odd");
}

// Question 7
var ch = window.prompt("Enter a character:");
if (ch === "a" || ch === "A" || ch === "e" || ch === "E" || ch === "i" || ch === "I" || ch === "o" || ch === "O" || ch === "u" || ch === "U"
) {
    console.log("vowel");
} else {
    console.log("consonant");
}

// Question 8
var n = Number(window.prompt("Enter a number:"));

for (var i = 1; i <= n; i++) {
    console.log(i);
}

// Question 9
var nn = Number(window.prompt("Enter a number:"));
for (var i = 1; i <= 12; i++) {
    console.log(nn * i);
}

// Question 10
var nnn = Number(window.prompt("Enter a number:"));
var result = "";
for (var i = 2; i <= nnn; i += 2)
    {
    result += i + " ";
}
console.log(result.trim());

// Question 11
var s = Number(window.prompt("Enter the base number:"));
var e = Number(window.prompt("Enter the exponent:"));
var result = 1;
for (var i = 1; i <= e; i++) {
    result = result * s;
}
console.log(result);


// Question 12
var s1 = Number(window.prompt("Enter marks of subject 1:"));
var s2 = Number(window.prompt("Enter marks of subject 2:"));
var s3 = Number(window.prompt("Enter marks of subject 3:"));
var s4 = Number(window.prompt("Enter marks of subject 4:"));
var s5 = Number(window.prompt("Enter marks of subject 5:"));

var total = s1 + s2 + s3 + s4 + s5;
var average = total / 5;
var percentage = (total / 500) * 100; 
console.log("Total marks = " + total);
console.log("Average Marks = " + average);
console.log("Percentage = " + percentage);


// Question 13
var mn = Number(window.prompt("Enter month number (1-12):"));

if (mn === 1 || mn === 3 || mn === 5 || mn === 7 || mn === 8 || mn === 10 || mn === 12) {
    console.log("Days in Month: 31");
} else if (mn === 4 || mn === 6 || mn === 9 || mn === 11) {
    console.log("Days in Month: 30");
} else if (mn === 2) {
    console.log("Days in Month: 28 or 29");
} else {
    console.log("Invalid month number");
}

// Question 14
var phy = Number(window.prompt("Enter marks for Physics:"));
var che = Number(window.prompt("Enter marks for Chemistry:"));
var bio = Number(window.prompt("Enter marks for Biology:"));
var math = Number(window.prompt("Enter marks for Mathematics:"));
var comp = Number(window.prompt("Enter marks for Computer:"));

var total = phy + che + bio + math + comp;
var per = (total / 500) * 100;  

console.log("Percentage = " + per + "%");

if (per >= 90) {
    console.log("Grade A");
} else if (per >= 80) {
    console.log("Grade B");
} else if (per >= 70) {
    console.log("Grade C");
} else if (per >= 60) {
    console.log("Grade D");
} else if (per >= 40) {
    console.log("Grade E");
} else {
    console.log("Grade F");
}

// Question 15
var month = Number(window.prompt("Enter month number from 1 to 12:"));
switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        console.log("Days in Month: 31");
        break;
    case 4: case 6: case 9: case 11:
        console.log("Days in Month: 30");
        break;
    case 2:
        console.log("Days in Month: 28 or 29");
        break;
    default:
        console.log("Invalid month number");
}

// Question 16
var ch = window.prompt("Enter a character:");

switch (ch) {
    case "a": case "A":
    case "e": case "E":
    case "i": case "I":
    case "o": case "O":
    case "u": case "U":
        console.log("Vowel");
        break;
    default:
        console.log("Consonant");
}

// Question 17
var k = Number(window.prompt("Enter first number:"));
var t = Number(window.prompt("Enter second number:"));

switch (true) {
    case (k > t):
        console.log("Max = " + k);
        break;
    case (t > k):
        console.log("Max = " + t);
        break;
    default:
        console.log("Both numbers are equal");
}

// Question 18
var numm = Number(window.prompt("Enter a number:"));

switch (numm % 2) {
    case 0:
        console.log("Even");
        break;
    default:
        console.log("Odd");
}


// Question 19
var aa = Number(window.prompt("Enter first number:"));
var bb = Number(window.prompt("Enter second number:"));
var op = window.prompt("Enter operator (+, -, *, /):");
switch (op) {
    case "+":
        console.log("Result = " + (aa + bb));
        break;
    case "-":
        console.log("Result = " + (aa - bb));
        break;
    case "*":
        console.log("Result = " + (aa * bb));
        break;
    case "/":
        if (bb !== 0) {
            console.log("Result = " + (aa / bv));
        } else {
            console.log("Division by zero not allowed");
        }
        break;
    default:
        console.log("Invalid operator");
}

















