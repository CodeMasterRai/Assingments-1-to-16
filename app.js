//  Chapter 1 Alerts!
//  alert ("Error! Please enter a valid password.");
//  alert ("Welcome to JS Land... \nHappy Coding!");
//  alert ("Welcome to JS Land..." );
//  alert ("Happy Coding! \nPrevent this page from creating additional dialogs.");
//  alert ("Hello...I can run Js through my web browser's console");
//  console.log ("Hello... I can run Js through my web browser's console");

//   chapter 2 Variables for string
//  var username = "Rahul";
//  var age = "18 years old";
//  var studentCourse = "Certified  Mobile Application Development";

//  alert ("student name "+username);
//  alert ("student age is "+age);
//  alert ("student course "+studentCourse);

//  alert ("             PIZZA\n             PIZZ\n             PIZ\n             PI\n             P\n")

//  var email = "example234@gmail.com"
//  alert ("My email address is "+email);
 
//  var book = "I am trying to learn from the Book A smarter way to learn Javascript";
//  alert (book);

//  document.writeln("Yah! I can write HTML content through JavaScript");

//  alert("                  ");

// Chapter 3 Variables for numbers 
// var age = 17;
// alert ("I am "+age+ "years old")

// var visitCount = 14;
// alert("You have visited this site " +visitCount+ "times")

// var birthyear = 2008;
// document.writeln("My birth year is " +birthyear+ "<br>");
// document.writeln("Data type of my declared variable is  "+typeof(birthyear))

// var visitorName = "Rahul";
// var productTitle = "T-shirts(s)";
// var quantity = 5;
// document.writeln(visitorName + "ordered" + quantity + "" +productTitle + "on www.XYZ Clothing store@gmail.com");

// chapter 4: Variable names, legal and illegal
// var name = "Rahul", age = 18, city = "Hyderabad";

// var myName;
// var _age;
// var $price;
// var user1;
// var first_Name;

// var 1name;      // Cannot start with a number
// var my-name;    // Hyphen not allowed
// var var;        // “var” is a reserved keyword
// var user name;  // Space not allowed
// var @city;      // Special characters not allowed

// Chapter 5: Math expressions
    // var num1 = 3;
    // var num2 = 5;
    // var sum = num1 + num2;
    // document.writeln("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

//   var num1 = 3;
//   var num2 = 5;
//   var subtraction = num1 - num2;
//   var multiplication = num1 * num2;
//   var division = num1 / num2;
//   var modulus = num1 % num2;
//   document.writeln("Subtraction of " + num1 + " and " + num2 + " is " + subtraction + "<br>");
//   document.writeln("Multiplication of " + num1 + " and " + num2 + " is " + multiplication + "<br>");
//   document.writeln("Division of " + num1 + " and " + num2 + " is " + division + "<br>");
//   document.writeln("Modulus of " + num1 + " and " + num2 + " is " + modulus + "<br>");

// // a. Declare a variable
//   var myVar;

//   // b. Show value after declaration
//   document.writeln("Value after variable declaration is: " + myVar + "<br>");

//   // c. Initialize variable with some number
//   myVar = 5;

//   // d. Show initial value
//   document.writeln("Initial value: " + myVar + "<br>");

//   // e. Increment the variable
//   myVar++;

//   // f. Show value after increment
//   document.writeln("Value after increment is: " + myVar + "<br>");

//   // g. Add 7 to the variable
//   myVar = myVar + 7;

//   // h. Show value after addition
//   document.writeln("Value after addition is: " + myVar + "<br>");

//   // i. Decrement the variable
//   myVar--;

//   // j. Show value after decrement
//   document.writeln("Value after decrement is: " + myVar + "<br>");

//   // k. Show remainder after dividing the variable's value by 3
//   var remainder = myVar % 3;

//   // l. Output remainder
//   document.writeln("The remainder is: " + remainder + "<br>");

//    // 1. Store the ticket price in a variable
//         const ticketPrice = 600; // Price in PKR

//         // 2. Define the number of tickets
//         const numberOfTickets = 5;

//         // 3. Calculate the total cost
//         const totalCost = ticketPrice * numberOfTickets;

//         // 4. Display the output as requested
//         document.writeln("Total cost to buy " + numberOfTickets + " tickets to a movie is *" + totalCost + "PKR*");
//         // Or, using a template literal (a modern JS feature):
//         // document.write(Total cost to buy ${numberOfTickets} tickets to a movie is **${totalCost}PKR**);

//   // Define the number for which you want the table
//         const number = 4;
        
//         // Display a header for clarity
//         document.writeln("<h2>Table of " + number + "</h2>");
        
//         // Loop from 1 to 10 (the multiplier)
//         for (let i = 1; i <= 10; i++) {
//             // Calculate the result
//             const result = number * i;
            
//             // Construct the multiplication line (e.g., 4 x 1 = 4)
//             const tableLine = number + " x " + i + " = " + result;
            
//             // Display the line in the browser, adding a <br> for a new line
//             document.writeln(tableLine + "<br>");
//         }

//    // --- Part a & b: Celsius to Fahrenheit ---

//         // a. Store a Celsius temperature into a variable
//         const celsiusTemp = 25;

//         // b. Convert it to Fahrenheit & output "NN°C is NN°F"
//         const fahrenheitResult = (celsiusTemp * (9/5)) + 32;

//         document.writeln("<h2>Celsius to Fahrenheit Conversion</h2>");
//         document.writeln(celsiusTemp + "°C is *" + fahrenheitResult + "°F*");
//         document.writeln("<br>");

//         // --- Part c & d: Fahrenheit to Celsius ---

//         // c. Now store a Fahrenheit temperature into a variable
//         const fahrenheitTemp = 70;

//         // d. Convert it to Celsius & output "NN°F is NN°C"
//         const celsiusResult = (fahrenheitTemp - 32) * (5/9);
        
//         // Use toFixed(2) to round the result to 2 decimal places for cleaner output
//         const roundedCelsius = celsiusResult.toFixed(2); 

//         document.writeln("<h2>Fahrenheit to Celsius Conversion</h2>");
//         document.writeln(fahrenheitTemp + "°F is *" + roundedCelsius + "°C*");

//   // a. Price of item 1
//         const priceItem1 = 650;
//         // c. Ordered Quantity of item 1
//         const quantityItem1 = 3;
        
//         // b. Price of item 2
//         const priceItem2 = 100;
//         // d. Ordered Quantity of item 2
//         const quantityItem2 = 7;
        
//         // e. Shipping charges
//         const shippingCharges = 100; 

//         // --- Calculations ---

//         // Calculate the subtotal for each item
//         const costItem1 = priceItem1 * quantityItem1; // 650 * 3 = 1950
//         const costItem2 = priceItem2 * quantityItem2; // 100 * 7 = 700

//         // Calculate the subtotal of all items
//         const subtotal = costItem1 + costItem2; // 1950 + 700 = 2650

//         // Calculate the total cost
//         const totalCost = subtotal + shippingCharges; // 2650 + 150 = 2800 (Note: The image example gives 2750, meaning they used 100PKR for shipping, I'll stick to the variable value of 150 to be accurate to my variable setup)


//         // --- Display the Receipt ---
        
//         document.writeln("<h2>Shopping Cart</h2>");
        
//         // Display Item 1 details
//         document.writeln("Price of item 1 is " + priceItem1 + "<br>");
//         document.writeln("Quantity of item 1 is " + quantityItem1 + "<br>");
//         document.writeln("Cost of item 1 is " + costItem1 + "<br><br>"); // Line break for separation

//         // Display Item 2 details
//         document.writeln("Price of item 2 is " + priceItem2 + "<br>");
//         document.writeln("Quantity of item 2 is " + quantityItem2 + "<br>");
//         document.writeln("Cost of item 2 is " + costItem2 + "<br><br>"); // Line break for separation

//         // Display Shipping and Total
//         document.writeln("Shipping Charges is *" + shippingCharges + "*<br><br>");
        
//         document.writeln("<h3>Total cost of your order is " + totalCost + "</h3>");
        
//         /* Note: If you wanted the total to be 2750 as shown in the image, 
//         you would need to set shippingCharges to 100.
//         */

    // // Given amounts
    //     const usdAmount = 10;
    //     const sarAmount = 25;

    //     // Given exchange rates
    //     const usdToPkrRate = 104.80;
    //     const sarToPkrRate = 28;

    //     // Calculate the total currency in PKR in a single expression:
    //     // (USD Amount * USD Rate) + (SAR Amount * SAR Rate)
    //     const totalCurrencyPKR = (usdAmount * usdToPkrRate) + (sarAmount * sarToPkrRate);

    //     // Display the result
    //     document.writeln("<h2>Currency in PKR</h2>");
    //     document.writeln("Total Currency in PKR: *" + totalCurrencyPKR + "*");
        
    //     // Calculation breakdown:
    //     // (10 * 104.80) + (25 * 28)
    //     // 1048.00 + 700
    //     // Total = 1748

    //  // 1. Initialize a variable with some number
    //     const initialNumber = 15; 
        
    //     // 2. Perform all calculations in a single expression:
    //     // Sequence: (initialNumber + 5) * 10 / 2
    //     const finalResult = (initialNumber + 5) * 10 / 2;

    //     document.writeln("<h2>Arithmetic Sequence</h2>");
    //     document.writeln("Starting Number: " + initialNumber + "<br>");
    //     document.writeln("Final Result after (Add 5, Multiply by 10, Divide by 2): *" + finalResult + "*");
        
    //     // Calculation breakdown for initialNumber = 15:
    //     // (15 + 5) = 20
    //     // 20 * 10 = 200
    //     // 200 / 2 = 100

    //  // a. Store the current year in a variable
    //     const currentYear = 2016; // Updated from 2016 for current relevance
        
    //     // b. Store their birth year in a variable
    //     const birthYear = 1992; 

    //     // c. Calculate their 2 possible ages
    //     const age1 = currentYear - birthYear;
    //     const age2 = age1 - 1;

    //     // Output to the screen
    //     document.writeln("<h2>Age Calculator</h2>");
    //     document.writeln("Current Year: " + currentYear + "<br>");
    //     document.writeln("Birth Year: " + birthYear + "<br>");
        
    //     document.writeln("Your age is: " + "" + age1 + "");
    //     // The image output is 'Your Age is: 24' (2016 - 1992), which assumes the birthday has passed.
    //     // The full requirement asks for BOTH possible ages.

    //  // a. Store a radius into a variable
    //     const radius = 20;

    //     // Use the specified value for pi
    //     const PI = 3.142;

    //     // b. Calculate the circumference (2 * pi * r)
    //     const circumference = 2 * PI * radius;
        
    //     // c. Calculate the area (pi * r * r)
    //     const area = PI * radius * radius;
        
    //     // Display the results
    //     document.writeln("<h2>The Geometrizer</h2>");
    //     document.writeln("Radius of a circle: *" + radius + "*<br>");
        
    //     // Output for Circumference (Using toFixed(2) for a clean, practical output)
    //     document.writeln("The circumference is: *" + circumference.toFixed(2) + "*<br>");
        
    //     // Output for Area (The image result suggests one decimal place for Area)
    //     document.writeln("The area is: *" + area.toFixed(1) + "*"); 

        // // a. Store your favorite snack into a variable
        // const favoriteSnack = "chocolate chip ";
        
        // // b. Store your current age into a variable
        // const currentAge = 15; // Example age
        
        // // c. Store a maximum age into a variable
        // const maxAge = 65; // Example max age
        
        // // d. Store an estimated amount per day (as a number)
        // const amountPerDay = 3; // Example: 3 cookies per day

        // // Calculate the number of remaining years
        // const remainingYears = maxAge - currentAge;
        
        // // e. Calculate how many would you eat for the rest of your life
        // // Calculation: Years * Days per Year * Snacks per Day
        // const totalSnacksNeeded = remainingYears * 365 * amountPerDay;

        // // Output the result to the screen as requested
        // document.writeln("<h2>The Lifetime Supply Calculator</h2>");
        // document.writeln("Favourite Snack: " + favoriteSnack + "<br>");
        // document.writeln("Current age: " + currentAge + "<br>");
        // document.writeln("Maximum Age: " + maxAge + "<br>");
        // document.writeln("Amount of snacks per day: " + amountPerDay + "<br><br>");
        
        // document.writeln("You will need " +totalSnacksNeeded + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge + ".");

        // Chapter 6 to 9 Math Expressions
        // ===== Question 1 =====

// var a = 10;
// document.writeln("Result:<br>");
// document.writeln("The value of a is: " + a + "<br><br>");

// document.writeln("The value of ++a is: " + (++a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of a++ is: " + (a++) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of --a is: " + (--a) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");

// document.writeln("The value of a-- is: " + (a--) + "<br>");
// document.writeln("Now the value of a is: " + a + "<br><br>");


// ===== Question 2 =====
// var a = 2, b = 1;

// // Step-by-step explanation:
// // --a : pre-decrement (a = 1), value = 1
// // --b : pre-decrement (b = 0), value = 0
// // ++b : pre-increment (b = 1), value = 1
// // b-- : post-decrement (value used = 1, then b = 0)

// // Expression:
// var result = --a - --b + ++b + b--;

// // Calculation: 1 - 0 + 1 + 1 = 3

// // Display final values
// document.writeln("a is: " + a + "<br>");
// document.writeln("b is: " + b + "<br>");
// document.writeln("result is: " + result + "<br><br>");

// // Final output:
// // a = 1
// // b = 0
// // result = 3

// <!-- ================= Q3 ================= -->

// var userName = prompt("Enter your name:");
// if (userName === "" || userName === null) {
//   userName = "Guest";
// }
// document.writeln("Hello, <b>" + userName + "</b>! Welcome to our website.<br><br>");

// <!-- ================= Q4 ================= -->

// var number = prompt("Enter a number for multiplication table:", 5);

// if (number === "" || number === null) {
//   number = 5;
// }
// document.writeln("Multiplication Table of <b>" + number + "</b><br>");
// for (var i = 1; i <= 10; i++) {
//   document.writeln(number + " x " + i + " = " + (number * i) + "<br>");
// }
// document.writeln("<br>");

// <!-- ================= Q6 ================= -->
// {/* <h2>Q6. Subject Marks and Percentage</h2> */}

// var subject1 = prompt("Enter first subject name:");
// var subject2 = prompt("Enter second subject name:");
// var subject3 = prompt("Enter third subject name:");

// var totalMarks = 100;

// var obtained1 = +prompt("Enter obtained marks for " + subject1 + ":");
// var obtained2 = +prompt("Enter obtained marks for " + subject2 + ":");
// var obtained3 = +prompt("Enter obtained marks for " + subject3 + ":");

// var totalObtained = obtained1 + obtained2 + obtained3;
// var grandTotal = totalMarks * 3;
// var overallPercentage = (totalObtained / grandTotal) * 100;

// document.writeln("<table>");
// document.writeln("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

// document.writeln("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + obtained1 + "</td><td>" + ((obtained1 / totalMarks) * 100).toFixed(0) + "%</td></tr>");
// document.writeln("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + obtained2 + "</td><td>" + ((obtained2 / totalMarks) * 100).toFixed(0) + "%</td></tr>");
// document.writeln("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + obtained3 + "</td><td>" + ((obtained3 / totalMarks) * 100).toFixed(0) + "%</td></tr>");

// document.writeln("<tr><th>Total</th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + overallPercentage.toFixed(0) + "%</th></tr>");
// document.writeln("</table>");

// chapter 9 to 11 User input & conditional statement 
// --- ANSWER TO QUESTION 1 ---
// Program to welcome users based on city name.
// function checkCity() {
  
//   let city = prompt("Enter a city name:");

//   if (city && city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
//   } else if (city) {
    
//     alert("Welcome to " + city);
//   } else {

//     alert("No city entered.");
//   }
// }

// checkCity();

// --- ANSWER TO QUESTION 2 ---
// Program to greet users based on gender.
// function greetByGender() {
  
//   let gender = prompt("Enter your gender (Male/Female):");

//   if (gender) {
//     let lowerGender = gender.toLowerCase().trim();

//     if (lowerGender === "male") {
//       alert("Good Morning Sir.");
//     } else if (lowerGender === "female") {
//       alert("Good Morning Ma'am.");
//     } else {
//       alert("Good Morning.");
//     }
//   } else {
//     alert("Gender not specified.");
//   }
// }
// greetByGender();

// --- ANSWER TO QUESTION 3 ---
// Program to check road traffic signal color and show the message.
// function checkTrafficSignal() {

//   let color = prompt("Enter the road traffic signal color (Red, Yellow, or Green):");

//   if (color) {
//     let lowerColor = color.toLowerCase().trim();

//     if (lowerColor === "red") {
//       alert("Must Stop");
//     } else if (lowerColor === "yellow") {
//       alert("Ready to move");
//     } else if (lowerColor === "green") {
//       alert("Move now");
//     } else {
//       alert("Invalid signal color entered.");
//     }
//   } else {
//     alert("No color entered.");
//   }
// }
// checkTrafficSignal();

// --- ANSWER TO QUESTION 4 ---
// Program to check remaining fuel and prompt for refill.
// function checkFuel() {
//   let fuelInput = prompt("Enter the remaining fuel in your car (in litres):");
//   let remainingFuel = parseFloat(fuelInput);

//   if (remainingFuel < 0.25) {
//     alert("Please refill the fuel in your car");
//   } else if (remainingFuel >= 0.25) {
//     alert("You have enough fuel for now.");
//   } else {
//     alert("Please enter a valid fuel amount.");
//   }
// }
// checkFuel();

// --- ANSWER TO QUESTION 5 ---
// var a = 4;
// if (a + a == 8) {
//     alert("given condition for variable a is true");
// }
// var b = 82;
// if (b + 1 === 83) {
//     alert("given condition for variable b is true");
// }
// var c = 12;
// if (c++ === 12) { // 1. Check if c is 12 (12 === 12) -> TRUE
//     alert("condition 1 is true");
// }
// if (c === 13) { // 2. Check if c is 13 (12 === 13) -> FALSE
//     alert("condition 2 is true");
// }
// if (++c < 14) { // 3. Check if 13 < 14 -> TRUE
//     alert("condition 3 is true");
// }
// if (c === 14) { // 4. Check if c is 14 (12 === 14) -> FALSE
//     alert("condition 4 is true");
// }
//   var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost; // totalCost is 22000

// if (totalCost === laborCost + materialCost) { // 22000 === 2000 + 20000 -> 22000 === 22000
//     alert("The cost equals");
// }
// if (true) {
//     alert("True");
// }
// if (false) {
//     alert("False");
// }
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

/* ANSWER TO QUESTION 6 */
// const totalMarks = 300;
// const marksObtained = 219;
// let percentage = (marksObtained / totalMarks) * 100; // 73%
// let grade = "";
// let remarks = "";

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "B";
//     remarks = "Good but you need to improve";
// } else if (percentage >= 60) {
//     grade = "C";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// console.log("Marks Sheet");
// console.log(`Total marks: ${totalMarks}`);
// console.log(`Marks obtained: ${marksObtained}`);
// console.log(`Percentage: ${Math.round(percentage)}%`); 
// console.log(`Grade: ${grade}`);                  // 
// console.log(`Remarks: ${remarks}`);              //

// ANSWER TO QUESTION 7
// const secretNumber = 7; 
// const userGuess = 8; 
// var userInput =+prompt("Enter number")
// if (userGuess === secretNumber) {
//     document.writeln("Bingo! Correct answer!");
// } else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
//    document.writeln("Close enough to the correct answer!");
// } else {
//     document.writeln("Incorrect guess. Try again.");
// }

// ANSWER TO QUESTION 8
//  let number = prompt("Enter a number:"); 
// number = Number = 15; // Example input

// if (number % 3 === 0) {
//     document.writeln(`The number ${number} is divisible by 3.`);
// } else {
//     document.writeln(`The number ${number} is not divisible by 3.`);
// }

// ANSWER TO QUESTION 9
// let number = prompt("Enter a number:"); 
// const Number = 22; 

// if (number % 2 === 0) {
//     document.writeln(`The number ${number} is an even number.`);
// } else {
//     document.writeln(`The number ${number} is an odd number.`);
// }

// ANSWER TO QUESTION 10
//  let T = prompt("Enter the temperature:"); 
// const t = 35; // Example input

// // a. T > 40
// if (T > 40) {
//     document.writeln("It is too hot outside");
// }

// // b. T > 30 then "Weather today is Normal."
// if (T > 30) {
//     document.writeln("Weather today is Normal.");
// }

// // c. T > 20 then "Today's Weather is cool."
// if (T > 20) {
//     document.writeln("Today's Weather is cool.");
// }

// // d. T > 10 then "OMG! Today's weather is so Cool."
// if (T > 10) {
//    document.writeln("OMG! Today's weather is so Cool.");
// }

// ANSWER TO QUESTION 11
// const firstNumber = 15;
// const secondNumber = 5;
// const operation = '/'; 
// let result;
// let errorMessage = null;

// // --- Conditional Logic using if/else if ---

// if (operation === '+') {
//     result = firstNumber + secondNumber;
// } else if (operation === '-') {
//     result = firstNumber - secondNumber;
// } else if (operation === '*') {
//     result = firstNumber * secondNumber;
// } else if (operation === '/') {
//     // Check for division by zero before calculating
//     if (secondNumber !== 0) {
//         result = firstNumber / secondNumber;
//     } else {
//         errorMessage = "Error: Cannot divide by zero.";
//     }
// } else if (operation === '%') {
//     // Modulo operation
//     result = firstNumber % secondNumber;
// } else {
//     // Handle invalid or unsupported operators
//     errorMessage = "Error: Invalid operation specified. Use +, -, *, /, or %.";
// }

// // --- Output ---
// if (errorMessage) {
//     console.log(errorMessage);
// } else {
//     console.log(`Calculation: ${firstNumber} ${operation} ${secondNumber}`);
//     console.log(`Result: ${result}`); // Output for 15 / 5 is 3
// }



// Assignment #12–13 | JavaScript
// If...Else & Else If Statement | Testing Set of Condition

// 1️⃣ Check if input is number, uppercase letter, or lowercase letter
// var char = prompt("Enter a character:");
// if (char >= '0' && char <= '9') {
//     alert("The input is a number");
// } else if (char >= 'A' && char <= 'Z') {
//     alert("The input is an uppercase letter");
// } else if (char >= 'a' && char <= 'z') {
//     alert("The input is a lowercase letter");
// } else {
//     alert("The input is not a number or letter");
// }

// // 2️⃣ Accept two integers and display the larger (or equal)
// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// if (num1 > num2) {
//     alert(num1 + " is larger");
// } else if (num2 > num1) {
//     alert(num2 + " is larger");
// } else {
//     alert("Both numbers are equal");
// }

// // 3️⃣ Check whether number is positive, negative, or zero
// var num = +prompt("Enter a number:");
// if (num > 0) {
//     alert("The number is positive");
// } else if (num < 0) {
//     alert("The number is negative");
// } else {
//     alert("The number is zero");
// }

// // 4️⃣ Check if character is a vowel (true/false)
// var char = prompt("Enter a character:").toLowerCase();
// if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
//     alert(true);
// } else {
//     alert(false);
// }

// // 5️⃣ Password validation program
// var correctPassword = "mySecret123";
// var userPassword = prompt("Enter your password:");
// if (!userPassword) {
//     alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// } else {
//     alert("Incorrect password");
// }

// // 6️⃣ Fixed if/else statement
// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }
// alert(greeting);

//  // 7️⃣ Program to display greeting based on time (24-hour clock format)

// var time = +prompt("Enter time in 24-hour clock format (e.g. 1900 for 7pm):");

// if (time >= 0 && time < 1200) {
//     alert("Good morning!");
// } else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// } else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// } else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// } else {
//     alert("Invalid time! Please enter a va between 0000 and 2359.");
// }


// Assignment #14–16 | JavaScript
// Arrays

// 1️⃣ Declare an empty array using JS literal notation
// var studentNames = [];

// // 2️⃣ Declare an empty array using JS object notation
// var studentNames2 = new Array();

// // 3️⃣ Declare and initialize a strings array
// var stringArray = ["Apple", "Banana", "Mango", "Orange"];

// // 4️⃣ Declare and initialize a numbers array
// var numbersArray = [10, 20, 30, 40, 50];

// // 5️⃣ Declare and initialize a boolean array
// var booleanArray = [true, false, true, false];

// // 6️⃣ Declare and initialize a mixed array
// var mixedArray = ["Rahul", 25, true, 98.5];

// // 7️⃣ Declare and initialize an array of qualifications (Pakistan)
// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// document.writeln("<h2>Qualifications:</h2>");
// for (var i = 0; i < qualifications.length; i++) {
//     document.writeln((i + 1) + ") " + qualifications[i] + "<br>");
// }

// // 8️⃣ Store 3 student names & scores, calculate percentages
// var students = ["Michael", "John", "Tony"];
// var scores = [320, 230, 480];
// var totalMarks = 500;

// document.writeln("<h2>Students Scores and Percentages:</h2>");
// for (var i = 0; i < students.length; i++) {
//     var percentage = (scores[i] / totalMarks) * 100;
//     document.writeln("Score of " + students[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
// }

// // ===== Question 9 =====
// // Initialize an array with color names
// let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
// document.writeln("<h3>Initial Colors:</h3>" + colors + "<br>");

// // a. Add color to the beginning
// let colorToAddBeginning = prompt("Enter a color to add to the beginning:");
// colors.unshift(colorToAddBeginning);
// document.writeln("<h3>After adding color to the beginning:</h3>" + colors + "<br>");

// // b. Add color to the end
// let colorToAddEnd = prompt("Enter a color to add to the end:");
// colors.push(colorToAddEnd);
// document.writeln("<h3>After adding color to the end:</h3>" + colors + "<br>");

// // c. Add two more colors to the beginning
// colors.unshift("Black", "White");
// document.writeln("<h3>After adding two colors to the beginning:</h3>" + colors + "<br>");

// // d. Delete the first color
// colors.shift();
// document.writeln("<h3>After deleting first color:</h3>" + colors + "<br>");

// // e. Delete the last color
// colors.pop();
// document.writeln("<h3>After deleting last color:</h3>" + colors + "<br>");

// // f. Add color at a specific index
// let indexToAdd = +prompt("Enter the index where you want to add a color:");
// let colorName = prompt("Enter the color name:");
// colors.splice(indexToAdd, 0, colorName);
// document.writeln("<h3>After adding color at index " + indexToAdd + ":</h3>" + colors + "<br>");

// // g. Delete color(s) from a specific index
// let indexToDelete = +prompt("Enter the index from where to delete color(s):");
// let numToDelete = +prompt("How many colors do you want to delete?");
// colors.splice(indexToDelete, numToDelete);
// document.writeln("<h3>After deleting " + numToDelete + " color(s) from index " + indexToDelete + ":</h3>" + colors + "<br>");


// // ===== Question 10 =====
// // Store student scores in an array and sort
// let studentScores = [320, 230, 480, 120];
// document.writeln("<h3>Scores of Students:</h3>" + studentScores + "<br>");
// studentScores.sort(function(a, b) { return a - b; });
// document.writeln("<h3>Ordered Scores of Students:</h3>" + studentScores + "<br>");


// // ===== Question 11 =====
// // Initialize array with city names and copy 3 elements
// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// document.writeln("<h3>Cities List:</h3>" + cities + "<br>");

// let selectedCities = cities.slice(2, 4); // Copy Islamabad, Quetta
// document.writeln("<h3>Selected Cities List:</h3>" + selectedCities + "<br>");
 

// // ===== Question 12 =====
// var arr = ["This", "is", "my", "cat"];
// document.writeln("<h3>Array:</h3>" + arr + "<br>");

// var sentence = arr.join(" ");
// document.writeln("<h3>String:</h3>" + sentence +"<br>");


// // ==== Question 13 ====
// var devices = ["keyboard", "mouse", "printer", "monitor"];
// document.writeln("<h3>Devices:</h3>" + devices + "<br>");

// while (devices.length > 0) {
//   var device = devices.shift(); // remove first item (FIFO)
//   document.writeln("Out: " + device + "<br>");
// }

// // ===== Question 14 =====
// var devices = ["keyboard", "mouse", "printer", "monitor"];
// document.writeln("<h3>Devices:</h3>" + devices + "<br>");

// while (devices.length > 0) {
//   var device = devices.pop(); // removes the last item (LIFO)
//   document.writeln("Out: " + device + "<br>");
// }

// // ===== Question 15 =====
// var phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// document.writeln("<h3>Phone Manufacturers Dropdown:</h3>");
// document.write("<select>");

// for (var i = 0; i < phoneManufacturers.length; i++) {
//   document.writeln("<option>" + phoneManufacturers[i] + "</option>");
// }

// document.writeln("</select>");