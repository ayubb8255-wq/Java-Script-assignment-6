//  =================================================================================================================================
// Q: 1. Write a program to take a number in a variable, do the required arithmetic to display the following result in your browser:   
// ==================================================================================================================================

 let num = 10;

 document.writeln("Result:<br>");
 document.writeln("The value of num is: " + num + "<br><br>");

 document.writeln("The value of ++num is: " + (++num) + "<br>");
 document.writeln("Now the value of num is: " + num + "<br><br>");

 document.writeln("The value of num++ is: " + (num++) + "<br>");
 document.writeln("Now the value of num is: " + num + "<br><br>");

 document.writeln("The value of --num is: " + (--num) + "<br>");
 document.writeln("Now the value of num is: " + num + "<br><br>");

 document.writeln("The value of num-- is: " + (num--) + "<br>");
 document.writeln("Now the value of num is: " + num + "<br>");

// ================================================================================================
// Q:2. What will be the output in variables a, b & result after execution of the following script: 
// ================================================================================================ 

 let a = 2, b = 1;

 document.writeln("a is " + a + "<br>");
   document.writeln("b is " + b + "<br><br>");

 let result = --a - --b + ++b + b--;

 document.writeln("result is " + result + "<br><br>");

 document.writeln("The value of a is " + a + "<br>");
 document.writeln("The value of b is " + b + "<br>");
 document.writeln("The value of result is " + result + "<br>");

// ===========================================================================
 // Q:3 Write a program that takes input a name from user & greet the user. 
// ===========================================================================


 let userName = prompt("Enter your name");

 document.writeln("Hello " + userName + "! Welcome to our website.");

// ===========================================================
//   Q:4 Write a program to take input a number from user & 
// display it’s multiplication table on your browser. If user 
// does not enter a new number, multiplication table of 5 
// should be displayed by default. 
// ===========================================================

 let num = prompt("Enter a number for multiplication table", "5");

 document.writeln("Multiplication Table of " + num + "<br><br>");

 for (var i = 1; i <= 10; i++) {
     document.writeln(num + " x " + i + " = " + (num * i) + "<br>");
 }

// ============================================================
//   Q:5 Take 
// a) Take three subjects name from user and store them in 3 
// different variables. 
// b) Total marks for each subject is 100, store it in another 
// variable. 
// c) Take obtained marks for first subject from user and 
// stored it in different variable. 
// d) Take obtained marks for remaining 2 subjects from user 
// and store them in variables. 
// e) Now calculate total marks and percentage and show the 
// result in browser like this.(Hint: user table) 
// ============================================================

let sub1 = prompt("Enter first subject name");
let sub2 = prompt("Enter second subject name");
let sub3 = prompt("Enter third subject name");

let totalMarks = 100;

let marks1 = +prompt("Enter obtained marks for " + sub1);
let marks2 = +prompt("Enter obtained marks for " + sub2);
let marks3 = +prompt("Enter obtained marks for " + sub3);

let totalObtained = marks1 + marks2 + marks3;
let totalAll = totalMarks * 3;
let percentage = (totalObtained / totalAll) * 100;

document.writeln("<h2>Subject Total Marks Obtained Marks Percentage</h2>");

document.writeln("<table border='1'>");

document.writeln("<tr>");
document.writeln("<th>Subject</th>");
document.writeln("<th>Total Marks</th>");
document.writeln("<th>Obtained Marks</th>");
document.writeln("<th>Percentage</th>");
document.writeln("</tr>");

document.writeln("<tr>");
document.writeln("<td>" + sub1 + "</td>");
document.writeln("<td>" + totalMarks + "</td>");
document.writeln("<td>" + marks1 + "</td>");
document.writeln("<td>" + ((marks1 / totalMarks) * 100) + "%</td>");
document.writeln("</tr>");

document.write("<tr>");
document.write("<td>" + sub2 + "</td>");
document.write("<td>" + totalMarks + "</td>");
document.write("<td>" + marks2 + "</td>");
document.write("<td>" + ((marks2 / totalMarks) * 100) + "%</td>");
document.write("</tr>");

document.writeln("<tr>");
document.writeln("<td>" + sub3 + "</td>");
document.writeln("<td>" + totalMarks + "</td>");
document.writeln("<td>" + marks3 + "</td>");
document.writeln("<td>" + ((marks3 / totalMarks) * 100) + "%</td>");
document.writeln("</tr>");

document.writeln("<tr>");
document.writeln("<th></th>");
document.writeln("<th>" + totalAll + "</th>");
document.writeln("<th>" + totalObtained + "</th>");
document.writeln("<th>" + percentage + "%</th>");
document.writeln("</tr>");

document.writeln("</table>");
