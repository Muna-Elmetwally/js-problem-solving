// QUES 1: Personalized Greeting
/*var name = prompt("what is your name?")
var age =Number( prompt("what is your age?"))
console.log("hello" +" "+ name +"!"+" "+ "You are" + " "+ age + " years old and you were born around 2006");
console.log(typeof( age)) //number
//____________________________________________________________________________________________________________________________


/*QUES 2:Currency Converter
     Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
Concepts: prompt() · Number() · arithmetic operators · variables · string formatting
EXAMPLES
In: egp = "1000" → Console: "1000 EGP = $21.18 USD, €18.40 EUR, £16.14 GBP" */

// var egpMoney = Number(prompt("what is THE AMOUNT of money in EGP?"))
// var usd = egpMoney / 47.22
// var eur = egpMoney / 54.35
// var gbp = egpMoney / 61.95

/* without string formatting
var finalAmount = console.log(egpMoney+  " EGP" + "= $" + usd + " USD, " +"€" + eur + " EUR, " + "£" + gbp + " GBP")

with string formatting*/
// var finalAmount = console.log(`${egpMoney} EGP  = $ ${usd} USD, € ${eur} EUR, £ ${gbp} GBP`)
// ----------------------------------------------------------------------------------------------------------------------------

/*QUES 3*/

// var num =Number( prompt("enter a random num?"))
// if (num%2==0) {
//     console.log(num + " is an even number");

// } else {
//         console.log(num + " is an odd number");

// }
//____________________________________________________________________________________________________________________________

/*QUES 4
Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
afternoon!" (12-17), or "Good evening!" (18-23)
Concepts: variables · if-else statements · comparison operators · console.log()*/

// var num = 15
// if (num >= 0 && num <= 11) {
//     console.log("Good morning!");

// } else if (num >= 12 && num <= 17) {
//     console.log("Good afternoon!");

// } else {
//     console.log("Good evening!");
// }
// ----------------------------------------------------------------------------------------------------------------------------

/* QUES 5
Average Score Calculator 
Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
Concepts: prompt() · Number() · arithmetic operators · comparison · if statement
EXAMPLES
In: score1 = "60", score2 = "70", score3 = "55" → Console: "Average: 61.67, Status: Pass"   */

// var subScore1=Number( prompt("enter your first subject score?"))
// var subScore2=Number( prompt("enter your second subject score?"))
// var subScore3=Number( prompt("enter your third subject score?"))
// var sum= subScore1+subScore2+subScore3
// var average= sum/3
// console.log("score1 = "+subScore1);
// console.log("score1 = "+subScore2);
// console.log("score1 = "+subScore3);
// console.log("Average: "+ average);

// if (average >=50) {
//    console.log("Status: PASS");

// } else {
//        console.log("Status: FAIL");
// }
//____________________________________________________________________________________________________________________________

/*QUES 6
Simple Calculator Easy
Get two numbers and an operator (+,-,*,/), perform calculation and display result
Concepts: prompt() · Number() · switch statement · arithmetic operators · string formatting
EXAMPLES
In: num1 = "10", num2 = "5", operator = "+" → Console: "10 + 5 = 15"
In: num1 = "20", num2 = "4", operator = "/" → Console: "20 / 4 = 5"
In: num1 = "7", num2 = "3", operator = "*" → Console: "7 * 3 = 21"*/

// var num1 = Number(prompt("enter your first num?"))
// var num2 = Number(prompt("enter your second num?"))
// var operator = prompt("enter preferred operator:(+,-,*,/)?")
// var result
// switch (operator) {
//     case "+":
//         result = num1 + num2
//         console.log(`${num1} + ${num2} = ${result} `); //string formatting

//         break;

//     case "-":
//         result = num1 - num2
//         console.log(`${num1} - ${num2} = ${result} `);

//         break;

//     case "*":
//         result = num1 * num2
//         console.log(`${num1} * ${num2} = ${result} `);

//         break;

//     case "/":
//         result = num1 / num2
//         console.log(`${num1} / ${num2} = ${result} `);

//         break;

//     default: console.log("invalid operator");

// }

// ----------------------------------------------------------------------------------------------------------------------------

/*QUES 7
table of 7
*/

// for(var i=1; i<=10; i++){
//     console.log(`7 * ${i} = ${7*i}`);
// }

//____________________________________________________________________________________________________________________________

/*QUES 8 
Even Numbers Printer Easy
Use a for loop to print even numbers from 2 to 10*/

// for(var i=2; i<=10; i+=2){
//     console.log(i);
// }

// ----------------------------------------------------------------------------------------------------------------------------

/* QUES 9
Factorial Calculator Easy
Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
Concepts: for loop · variables · arithmetic operators · accumulator pattern*/

// var factorial = 1;
// for (var i = 1; i <= 5; i++) {
//   factorial = factorial * i;
// }
// console.log(factorial);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 10*/

// var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 11*/

// var x =Number( prompt("enter 1st number?"))
// var y =Number( prompt("enter 2nd number?"))
// console.log("after swapping: num1= " + y + ", num2= " + x)

/*or*/

// var x =Number( prompt("enter 1st number?"))
// var y =Number( prompt("enter 2nd number?"))
// x = x + y;
// y = x - y;
// x = x - y;
// console.log("after swapping: num1= " + x + ", num2= " + y)


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 12 

Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
Concepts: prompt() · Number() · Boolean() · logical operators (||) · comparison · if statement
EXAMPLES
In: age = "16", hasTicket = "yes" → Console: "Access granted: true"
In: age = "20", hasTicket = "no" → Console: "Access granted: true"*/

// var age =Number( prompt("what is your age?"))
// var hasTicket= prompt("do you have a ticket: yes/no")
// if (age >= 18 || hasTicket === "yes") {
//      console.log("Access granted: true");
// } else {
//      console.log("Access granted: false");

// }

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 13: 
Largest Number Finder 
Get three numbers, find and display the largest using nested if statements
Concepts: prompt() · Number() · comparison operators · nested if-else statements
EXAMPLES
In: a = "45", b = "67", c = "23" → Console: "Largest number is: 67" */

// var n = Number(prompt("enter first number?"));
// var x = Number(prompt("enter second number?"));
// var y = Number(prompt("enter third number?"));

// var largestNum;

// if (n > y) {
//   if (n > x) {
//     largestNum = n;
//   } else {
//     largestNum = x;
//   }
// } else {
//   if (y > x) {
//     largestNum = y;
//   } else {
//     largestNum = x;
//   }
// }

// console.log(`largest number is: ${largestNum}`);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 14:
Salary Calculator 
Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
Concepts: prompt() · Number() · if-else · arithmetic operators · multiple calculations
EXAMPLES
In: hours = "45", rate = "20" → Console: "Regular: $800, Overtime: $150, Total: $950"
*/

// var hrs = Number(prompt("enter hours?"));
// var hrsRate = Number(prompt("enter hrs rate?"));

// var regular;
// var overtime;

// if (hrs > 40) {
//   regular = 40 * hrsRate;
//   overtime = (hrs - 40) * hrsRate * 1.5;
// } else {
//   regular = hrs * hrsRate;
//   overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques
15. BMI Calculator Easy
BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-
29.9), Obese(30+)
Concepts: prompt() · Number() · division · arithmetic · if-else ladder · formatting
EXAMPLES
In: weight = "70", height = "1.75" → Console: "BMI: 22.86 - Normal weight"
In: weight = "90", height = "1.80" → Console: "BMI: 27.78 - Overweight"
In: weight = "55", height = "1.70" → Console: "BMI: 19.03 - Normal weight"
*/


// var weight = Number(prompt("enter your weight in kg?"));
// var height = Number(prompt("enter your height in m?"));
// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//   console.log("underweight");
// } else if (bmi < 25) {
//   console.log("normal");
// } else if (bmi < 30) {
//   console.log("overweight");
// } else {
//   console.log("obese");
// }

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*Ques 16 
Shopping Cart Total 
Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
Concepts: prompt() · Number() · arithmetic · if statement · multiple calculations
EXAMPLES
In: amount = "120" → Console: "Subtotal: $120, Tax: $12, Discount: $6, Final: $126"
In: amount = "80" → Console: "Subtotal: $80, Tax: $8, Discount: $0, Final: $88"
In: amount = "200" → Console: "Subtotal: $200, Tax: $20, Discount: $10, Final: $210"*/


// var purchaseAmount = Number(prompt("Enter your purchase amount:"));

// var tax = purchaseAmount * 10 / 100;
// var discount = 0;

// if (purchaseAmount > 100) {
//   discount = purchaseAmount * 5 / 100;
// }

// var finalPrice = purchaseAmount + tax - discount;

// console.log("Subtotal: $" + purchaseAmount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);


// _____________________________________________________________________________________________________________

/*ques:
17. ATM Simulator 
Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
Concepts: prompt() · Number() · switch statement · arithmetic operators · variables
EXAMPLES
In: operation = "2", amount = "100", Balance = "500" → Console: "Withdrew $100. New balance: $400"
In: operation = "3", amount = "200", Balance = "500" → Console: "Deposited $200. New balance: $700"
In: operation = "1", Balance = "500" → Console: "Your balance is: $500"
*/


// var balance = 500;
// var getOperation = Number(prompt("enter an operation: 1 = balance, 2 = Withdraw, 3 = Deposit"));

// switch (getOperation) {
//   case 1:
//     console.log("Your balance is: $" + balance);
//     break;
//   case 2:
//     var withDrawAmount = Number(prompt("Enter the amount to withdraw:"));
//     balance = balance - withDrawAmount;
//     console.log("Withdrew $" + withDrawAmount + ". New balance: $" + balance);
//     break;
//   case 3:
//     var depositAmount = Number(prompt("Enter the amount to deposit:"));
//     balance = balance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + balance);
//     break;
//   default:
//     console.log("Invalid operation.");
// }

// _____________________________________________________________________________________________________________
/*ques:
18. FizzBuzz 
Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'
Concepts: for loop · modulus operator · if-else statements · string concatenation · console.log()
EXAMPLES
In: N/A → Console: 1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz ...*/


// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


/* -------------------------------------------------------------------------------------
ques: 19. Star Pattern Printer 
The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
number of stars per line increases incrementally, forming a triangular structure.
Concepts: prompt() · Number() · nested for loops · string concatenation · pattern logic
EXAMPLES
In: rows = "5"
Console:
*
**
***
****
*****

In: rows = "3"
Console:
*
**
***

In: rows = "4"
Console:
*
**
***
****

*/






// _____________________________________________________________________________________________

/*QUEST: 20. Sum of Digits 
Get a number from the user and add up all of its digits.
Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.
Concepts: prompt() ∙ strings ∙ Number() ∙ for loop ∙ arithmetic operators ∙ console.log()
EXAMPLES
In: num = "123" → Console: "Sum of digits: 6"
In: num = "4097" → Console: "Sum of digits: 20"
In: num = "5" → Console: "Sum of digits:*/


// var num = prompt("Enter a number:");
// var total = 0;

// for (var i = 0; i < num.length; i++) {
//   total += Number(num[i]);
// }

// console.log("Sum of digits: " + total);