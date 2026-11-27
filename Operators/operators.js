// 1.

// A] if Statement:


// 01]Write a program to check if a number is divisible by 5. If yes, print “Divisible by 5”.

// 02]Check if a person’s age is greater than or equal to 60. If true, print “Senior Citizen”.

// 03]Write a program that checks if a given number is greater than 100. If yes, print “Big Number”.

// 04]Check if the temperature is less than 10. If true, print “Very Cold”.

// 05]Write a program to check if a student scored full marks (100). If yes, print “Perfect Score”.

// 06]Check if a number is negative. If it is, print “Negative Number”.

// 07]Write a program that checks if a user has entered an empty string. If the string is empty, print “No input provided”.

// 08]Check if a given year is divisible by 100. If yes, print “Century Year”.

// 09]Write a program to check if a number is both positive and even using a single if condition. If true, print “Positive Even Number”.

// 10]Check if the value of a variable marks is greater than or equal to 35 and less than or equal to 100. If true, print “Valid Marks”.

// 1. Check if a number is divisible by 5
let divisibleByFiveNumber = 25;

if (divisibleByFiveNumber % 5 === 0) {
    console.log("Divisible by 5");
}


// 2. Check if age is 60 or above
let seniorCitizenAge = 65;

if (seniorCitizenAge >= 60) {
    console.log("Senior Citizen");
}


// 3. Check if number is greater than 100
let numberGreaterThan100 = 150;

    if (numberGreaterThan100 > 100) {
    console.log("Big Number");
}


// 4. Check if temperature is less than 10
let temperature = 5;

if (temperature < 10) {
    console.log("Very Cold");
}


// 5. Check if student scored full marks
let fullMarksScore = 100;

if (fullMarksScore === 100) {
    console.log("Perfect Score");
}


// 6. Check if number is negative
let negativeNumber = -10;

if (negativeNumber < 0) {
    console.log("Negative Number");
}


// 7. Check if string is empty
let input = "";

if (input === "") {
    console.log("No input provided");
}


// 8. Check if year is divisible by 100
let centuryYear = 2000;

if (centuryYear % 100 === 0) {
    console.log("Century Year");
}


// 9. Check if number is positive and even
let num4 = 20;

if (num4 > 0 && num4 % 2 === 0) {
    console.log("Positive Even Number");
}


// 10. Check if marks are between 35 and 100
let validMarks = 75;

if (validMarks >= 35 && validMarks <= 100) {
    console.log("Valid Marks");
}


// 2.
// B] if...else Statement:


// 01]Write a program to check whether a number is even or odd.

// 02]Check if a person is eligible to vote (age ≥ 18). Print “Eligible” or “Not Eligible”.

// 03]Write a program that checks whether a number is positive or negative.

// 04]Check if a student has passed or failed based on marks (pass mark = 35).

// 05]Write a program to check whether a given character is an uppercase letter or not.
// (Hint: Use character comparison)

// 06]Check if a number is divisible by 3 or not. Print appropriate messages.

// 07]Write a program that takes a password as input. If the password is “admin123”, print “Login Successful”, otherwise print “Incorrect Password”.

// 08]Check whether a given year is a leap year or not using the basic rule (divisible by 4).

// 09]Write a program to find the greater of two numbers using if...else.

// 10]Check if a number is positive, negative, or zero using only if...else (you may use nested or multiple conditions carefully).

// Assignment: if...else if...else & Nested if Statements

// 1. Check whether a number is even or odd
let evenOddNumber = 10;

if (evenOddNumber % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}


// 2. Check voting eligibility
let votingAge = 20;

if (votingAge >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}


// 3. Check whether a number is positive or negative
let positiveNegativeNumber = -5;

if (positiveNegativeNumber >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}


// 4. Check whether student has passed or failed
let ifElseStudentMarks = 45;

if (ifElseStudentMarks >= 35) {
    console.log("Passed");
} else {
    console.log("Failed");
}


// 5. Check whether a character is uppercase
let uppercaseChar = "A";

if (uppercaseChar >= "A" && uppercaseChar <= "Z") {
    console.log("Uppercase Letter");
} else {
    console.log("Not Uppercase Letter");
}


// 6. Check whether a number is divisible by 3
let num3 = 12;

if (num3 % 3 === 0) {
    console.log("Divisible by 3");
} else {
    console.log("Not Divisible by 3");
}


// 7. Check password
let password = "admin123";

if (password === "admin123") {
    console.log("Login Successful");
} else {
    console.log("Incorrect Password");
}


// 8. Check leap year
let basicLeapYear = 2024;

if (basicLeapYear % 4 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}


// 9. Find greater of two numbers
let a = 25;
let b = 15;

if (a > b) {
    console.log("Greater number is " + a);
} else {
    console.log("Greater number is " + b);
}


// 10. Check positive, negative, or zero
let positiveEvenNumber = 20;

if (positiveEvenNumber > 0 && positiveEvenNumber % 2 === 0) {
    console.log("Positive");
} else if (num4 < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// 3.

// C] if...else if...else Statement:


// 01]Write a program that takes a month number (1–12) and prints the corresponding season:
// Winter (12, 1, 2), Summer (3, 4, 5), Monsoon (6, 7, 8), Autumn (9, 10, 11).

// 02]Create a simple tax calculator based on income:
// Income < 3,00,000 → No tax
// 3,00,000 – 7,00,000 → 5% tax
// 7,00,000 – 10,00,000 → 10% tax
// Above 10,00,000 → 15% tax
// Print the tax amount.

// 03]Write a program that checks a student’s score and prints:
// “Outstanding” (90 and above), “Good” (70–89), “Average” (40–69), “Needs Improvement” (below 40).

// 04]Check the speed of a vehicle and print:
// “Slow” (below 40), “Normal” (40–80), “Fast” (above 80).

// 05]Write a program that checks a person’s height (in cm) and prints:
// “Short” (< 150), “Average” (150–170), “Tall” (> 170).

// 06]Check the day number (1–7) and print whether it is a Weekday or Weekend
// (1 to 5 = Weekday, 6 and 7 = Weekend).

// 07]Write a program that calculates electricity bill based on units:
// 0–50 units → ₹2 per unit
// 51–150 units → ₹4 per unit
// Above 150 units → ₹6 per unit
// Print the total bill.

// 08]Create a program that checks a student’s attendance percentage and prints:
// “Excellent” (≥ 90), “Good” (75–89), “Satisfactory” (50–74), “Poor” (< 50).

// 09]Write a program that takes three subject marks and finds the highest mark among them using if...else if...else.

// 10]Check a number and print one of the following:
// “Positive Even”, “Positive Odd”, “Negative Even”, “Negative Odd”, or “Zero”.


///// ---------Q01 ANS:-------------///////

// 1. Month Number -> Season
let seasonMonth = 4;

if (seasonMonth === 12 || seasonMonth === 1 || seasonMonth === 2) {
    console.log("Winter");
} else if (seasonMonth === 3 || seasonMonth === 4 || seasonMonth === 5) {
    console.log("Summer");
} else if (seasonMonth === 6 || seasonMonth === 7 || seasonMonth === 8) {
    console.log("Monsoon");
} else if (seasonMonth === 9 || seasonMonth === 10 || seasonMonth === 11) {
    console.log("Autumn");
} else {
    console.log("Invalid month");
}


// 2. Tax Calculator
let income = 800000;
let tax;

if (income < 300000) {
    tax = 0;
} else if (income <= 700000) {
    tax = income * 0.05;
} else if (income <= 1000000) {
    tax = income * 0.10;
} else {
    tax = income * 0.15;
}

console.log("Tax = ₹" + tax);


// 3. Student Score
let score = 85;

if (score >= 90) {
    console.log("Outstanding");
} else if (score >= 70) {
    console.log("Good");
} else if (score >= 40) {
    console.log("Average");
} else {
    console.log("Needs Improvement");
}


// 4. Vehicle Speed
let speed = 70;

if (speed < 40) {
    console.log("Slow");
} else if (speed <= 80) {
    console.log("Normal");
} else {
    console.log("Fast");
}


// 5. Height
let height = 175;

if (height < 150) {
    console.log("Short");
} else if (height <= 170) {
    console.log("Average");
} else {
    console.log("Tall");
}


// 6. Day Number
let dayNumber = 6;

if (dayNumber >= 1 && dayNumber <= 5) {
    console.log("Weekday");
} else if (dayNumber === 6 || dayNumber === 7) {
    console.log("Weekend");
} else {
    console.log("Invalid day");
}


// 7. Electricity Bill
let units = 120;
let bill;

if (units <= 50) {
    bill = units * 2;
} else if (units <= 150) {
    bill = units * 4;
} else {
    bill = units * 6;
}

console.log("Electricity Bill = ₹" + bill);


// 8. Attendance
let attendance = 85;

if (attendance >= 90) {
    console.log("Excellent");
} else if (attendance >= 75) {
    console.log("Good");
} else if (attendance >= 50) {
    console.log("Satisfactory");
} else {
    console.log("Poor");
}


// 9. Highest of Three Marks
let mark1 = 75;
let mark2 = 88;
let mark3 = 82;
let highest;

if (mark1 >= mark2 && mark1 >= mark3) {
    highest = mark1;
} else if (mark2 >= mark1 && mark2 >= mark3) {
    highest = mark2;
} else {
    highest = mark3;
}

console.log("Highest Mark = " + highest);


// 10. Positive/Negative and Even/Odd
let signNumber = -7;

if (signNumber === 0) {
    console.log("Zero");
} else if (signNumber > 0 && signNumber % 2 === 0) {
    console.log("Positive Even");
} else if (signNumber > 0 && signNumber % 2 !== 0) {
    console.log("Positive Odd");
} else if (signNumber < 0 && signNumber % 2 === 0) {
    console.log("Negative Even");
} else {
    console.log("Negative Odd");
}


// 4.
// D]. Nested if Statement


// 01]Check if a number is greater than 10.
// If yes, then check whether it is divisible by 3 and print the appropriate message.

// 02]Write a program that first checks if a person is 18 or older.
// If yes, then check if they have a voter ID. Print “Can Vote” only if both conditions are true.

// 03]Check if a student has scored 40 or more marks.
// If yes, then check if the score is 80 or above and print “Passed with Distinction”.

// 04]Create a simple ATM system:
// First check if the PIN is correct.
// If PIN is correct, then check if the account balance is sufficient for withdrawal.

// 05]Write a program that checks if a year is divisible by 4.
// If yes, then further check if it is divisible by 100.
// If it is divisible by 100, then check if it is also divisible by 400 to confirm it is a leap year.

// 06]Check if a user has entered a valid email (contains “@”).
// If yes, then check if the email ends with “.com”.
// If both are true, then check if the length of the email is greater than 10 characters and print “Valid Email”.

// 07]Write a program for online shopping:
// First check if the cart total is ₹1000 or more.
// If yes, then check if the user is a premium member.
// If the user is premium, give 20% discount, otherwise give 10% discount.
// Finally print the final amount after discount.

// 08]Check if a number is positive.
// If yes, then check whether it is even.
// If it is even, then further check if it is divisible by 4 and print “Positive Even and Divisible by 4”.

// 09]Create a job eligibility checker with multiple conditions:
// First check if age is between 21 and 30.
// If age is valid, then check if the candidate has a graduation degree.
// If the degree is present, then check if the candidate has at least 2 years of experience.
// Print “Eligible for Interview” only if all three conditions are true.

// 10]Write a nested program for exam eligibility:
// First check if the student is present.
// If present, then check if internal marks are ≥ 30.
// If internal marks are valid, then check if external marks are ≥ 35.
// Print “Eligible for Final Exam” only when all conditions are satisfied.

// 1. Check if a number is greater than 10 and divisible by 3
let num = 15;

if (num > 10) {
    if (num % 3 === 0) {
        console.log("Number is greater than 10 and divisible by 3");
    } else {
        console.log("Number is greater than 10 but not divisible by 3");
    }
} else {
    console.log("Number is not greater than 10");
}


// 2. Check age and voter ID
let age = 20;
let voterId = true;

if (age >= 18) {
    if (voterId === true) {
        console.log("Can Vote");
    }
}



// 3. Check student marks
let studentMarks = 85;

if (studentMarks >= 40) {
  if (studentMarks >= 80) {
        console.log("Passed with Distinction");
    } else {
        console.log("Passed");
    }
} else {
    console.log("Failed");
}


// 4. Simple ATM system
let pin = 1234;
let enteredPin = 1234;
let balance = 5000;
let withdrawal = 3000;

if (enteredPin === pin) {
    if (balance >= withdrawal) {
        balance = balance - withdrawal;
        console.log("Withdrawal Successful");
        console.log("Remaining Balance:", balance);
    } else {
        console.log("Insufficient Balance");
    }
} else {
    console.log("Incorrect PIN");
}


// 5. Check leap year
let year = 2024;

if (year % 4 === 0) {
    if (year % 100 === 0) {
        if (year % 400 === 0) {
            console.log("Leap Year");
        } else {
            console.log("Not a Leap Year");
        }
    } else {
        console.log("Leap Year");
    }
} else {
    console.log("Not a Leap Year");
}


// 6. Check valid email
let email = "student@example.com";

if (email.includes("@")) {
    if (email.endsWith(".com")) {
        if (email.length > 10) {
            console.log("Valid Email");
        }
    }
}


// 7. Online shopping discount
let cartTotal = 1500;
let premiumMember = true;
let discount;
let finalAmount;

if (cartTotal >= 1000) {
    if (premiumMember === true) {
        discount = cartTotal * 0.20;
    } else {
        discount = cartTotal * 0.10;
    }

    finalAmount = cartTotal - discount;
} else {
    finalAmount = cartTotal;
}

console.log("Final Amount: ₹" + finalAmount);


// 8. Positive, even and divisible by 4
let number = 16;

if (number > 0) {
    if (number % 2 === 0) {
        if (number % 4 === 0) {
            console.log("Positive Even and Divisible by 4");
        } else {
            console.log("Positive Even but not divisible by 4");
        }
    } else {
        console.log("Positive but Odd");
    }
} else {
    console.log("Number is not positive");
}


// 9. Job eligibility checker
let candidateAge = 25;
let hasDegree = true;
let experience = 3;

if (candidateAge >= 21 && candidateAge <= 30) {
    if (hasDegree === true) {
        if (experience >= 2) {
            console.log("Eligible for Interview");
        }
    }
}


// 10. Exam eligibility
let present = true;
let internalMarks = 35;
let externalMarks = 40;

if (present === true) {
    if (internalMarks >= 30) {
        if (externalMarks >= 35) {
            console.log("Eligible for Final Exam");
        }
    }
}

// 5.

// switch Statement – 10 Questions
// 01]Write a program that takes a month number (1–12) and prints the number of days in that month using switch
// (Hint: Consider 28/29 for February as 28 for simplicity).

// 02]Write a program that checks a character and prints whether it is a vowel or consonant using switch.

// 03]Create a program that takes a number from 1 to 4 and prints the season using multiple cases together:
// 1 or 2 → Winter
// 3 or 4 → Summer

// 04]Write a program using switch (true) to assign class based on marks:
// ≥ 75 → Distinction
// ≥ 60 → 1st class
// ≥ 50 → 2nd class
// ≥ 35 → 3rd class
// below 35 → Failed

// 05]Create a nested switch program:
// First take a role (“admin” or “user”).
// If role is “admin”, then take an action (“create”, “edit”, “delete”) and print the corresponding message.
// If role is “user”, print “Limited Access”.

//06] Predict and explain the output of the following code. Then correct it so that only one message is printed:

// let fruit = "mango";

// switch (fruit) {
//   case "apple":
//     console.log("Apple is red");
//   case "mango":
//     console.log("Mango is yellow");
//   case "banana":
//     console.log("Banana is yellow");
//   default:
//     console.log("Unknown fruit");
// }
// 07]Write a program that takes a value which can be either a number or a string (0, "0", false, null, undefined) and uses switch to correctly identify each one. Explain why some values may not match as expected.

// 08]Create a tricky calculator using switch that supports these operations:
// +, -, *, /, %, and also ** (exponentiation).
// Handle division by zero properly inside the corresponding case.

// 09]Write a program using switch that takes a date (day number of the month) and prints:
// “Beginning of the month” (1–10)
// “Middle of the month” (11–20)
// “End of the month” (21–31)
// Use switch (true) technique for range checking.

// 10]Create a multi-level nested switch program for an online food ordering system:
// First select Category: "veg" or "nonveg".
// Then select Item based on category.
// Finally select Size: "half" or "full" and print the final order summary with price.


// -------Q01--------////
let month = 2;

switch (month) {
  case 1:
    console.log("31 days");
    break;
  case 2:
    console.log("28 days");
    break;
  case 3:
    console.log("31 days");
    break;
  case 4:
    console.log("30 days");
    break;
  case 5:
    console.log("31 days");
    break;
  case 6:
    console.log("30 days");
    break;
  case 7:
    console.log("31 days");
    break;
  case 8:
    console.log("31 days");
    break;
  case 9:
    console.log("30 days");
    break;
  case 10:
    console.log("31 days");
    break;
  case 11:
    console.log("30 days");
    break;
  case 12:
    console.log("31 days");
    break;
  default:
    console.log("Invalid month");
}
// -------Q02--------////
let ch = "e";

switch (ch.toLowerCase()) {
  case "a":
  case "e":
  case "i":
  case "o":
  case "u":
    console.log("Vowel");
    break;

  default:
    console.log("Consonant");
}
// -------Q03--------////
let season = 3;

switch (season) {
  case 1:
  case 2:
    console.log("Winter");
    break;

  case 3:
  case 4:
    console.log("Summer");
    break;

  default:
    console.log("Invalid number");
}
// -------Q04--------////
let marks = 68;

switch (true) {
  case marks >= 75:
    console.log("Distinction");
    break;

  case marks >= 60:
    console.log("1st class");
    break;

  case marks >= 50:
    console.log("2nd class");
    break;

  case marks >= 35:
    console.log("3rd class");
    break;

  default:
    console.log("Failed");
}
// -------Q05--------////
let role = "admin";
let action = "create";

switch (role) {
  case "admin":
    switch (action) {
      case "create":
        console.log("Admin can create");
        break;

      case "edit":
        console.log("Admin can edit");
        break;

      case "delete":
        console.log("Admin can delete");
        break;

      default:
        console.log("Invalid action");
    }
    break;

  case "user":
    console.log("Limited Access");
    break;

  default:
    console.log("Invalid role");
}
// -------Q06--------////

let fruit = "mango";

switch (fruit) {
  case "apple":
    console.log("Apple is red");
    break;

  case "mango":
    console.log("Mango is yellow");
    break;

  case "banana":
    console.log("Banana is yellow");
    break;

  default:
    console.log("Unknown fruit");
    break;
}
// -------Q07--------////
let value = "0";

switch (value) {
  case 0:
    console.log("This is the number 0");
    break;

  case "0":
    console.log('This is the string "0"');
    break;

  case false:
    console.log("This is false");
    break;

  case null:
    console.log("This is null");
    break;

  case undefined:
    console.log("This is undefined");
    break;

  default:
    console.log("Unknown value");
}
// -------Q08--------////
let num1 = 10;
let num2 = 3;
let operator = "**";

switch (operator) {
  case "+":
    console.log(num1 + num2);
    break;

  case "-":
    console.log(num1 - num2);
    break;

  case "*":
    console.log(num1 * num2);
    break;

  case "/":
    if (num2 === 0) {
      console.log("Cannot divide by zero");
    } else {
      console.log(num1 / num2);
    }
    break;

  case "%":
    if (num2 === 0) {
      console.log("Cannot find remainder with zero");
    } else {
      console.log(num1 % num2);
    }
    break;

  case "**":
    console.log(num1 ** num2);
    break;

  default:
    console.log("Invalid operator");
}
// -------Q09-------////
let day = 18;

switch (true) {
  case day >= 1 && day <= 10:
    console.log("Beginning of the month");
    break;

  case day >= 11 && day <= 20:
    console.log("Middle of the month");
    break;

  case day >= 21 && day <= 31:
    console.log("End of the month");
    break;

  default:
    console.log("Invalid day");
}
// -------Q10-------////
let category = "veg";
let item = "paneer";
let size = "full";

let price;

switch (category) {
  case "veg":

    switch (item) {
      case "paneer":

        switch (size) {
          case "half":
            price = 120;
            break;

          case "full":
            price = 220;
            break;

          default:
            console.log("Invalid size");
        }

        break;

      case "veg-biryani":

        switch (size) {
          case "half":
            price = 100;
            break;

          case "full":
            price = 180;
            break;

          default:
            console.log("Invalid size");
        }

        break;

      default:
        console.log("Invalid veg item");
    }

    break;

  case "nonveg":

    switch (item) {
      case "chicken":

        switch (size) {
          case "half":
            price = 180;
            break;

          case "full":
            price = 320;
            break;

          default:
            console.log("Invalid size");
        }

        break;

      case "chicken-biryani":

        switch (size) {
          case "half":
            price = 150;
            break;

          case "full":
            price = 280;
            break;

          default:
            console.log("Invalid size");
        }

        break;

      default:
        console.log("Invalid nonveg item");
    }

    break;

  default:
    console.log("Invalid category");
}





