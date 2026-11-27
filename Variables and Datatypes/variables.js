// 1

let class1Collection = 15000;
let class2Collection = 12500;
let totalCollection = class1Collection + class2Collection;
console.log("Total Collection: ₹" + totalCollection);

// 2

// Q02:-A person reads 18 pages in the morning and 25 pages in the evening. Find the total pages read.

morning_pages = 18
evening_pages = 2
total_pages = morning_pages + evening_pages

 
print("Total pages read:", total_pages)

// 3

// A shop sold 125 items on Monday and 178 items on Tuesday. Find the total items sold.

monday_sales = 125
tuesday_sales = 178

total_sales = monday_sales + tuesday_sales

print("Total items sold:", total_sales)

// 4
// Additional Questions (Addition +)

// Predict the output:
let a = "10";
let b = 5;
let result4 = a + b;
console.log(result4);

// 5
// 05:-Predict the output:

let x = 5;
let y = "3";
let result5 = x + y;
console.log(result5);

// 6
// 06Predict the output:

let p = "Hello";
let q = "World";
let result6 = p + " " + q;
console.log(result6);

// 7
// 07:-Predict the output:

let m = 0;
let n = false;
let result = m + n;
console.log(result);

// 8
// 08:-Predict the output:

let val1 = 100;
let val2 = "200";
let val3 = val1 + val2;
console.log(val3);

// 9

// 2. Subtraction -
// Write a JavaScript program to solve each problem:
// 01 A bus has 80 seats, and 53 seats are occupied. Find the number of empty seats.


occupied_seats = 53


empty_seats = total_seats - occupied_seats

print("Number of empty seats:", empty_seats)
// 02 A student has 500 marks and loses 35 marks due to incorrect answers. Find the final marks.
initial_marks = 500
lost_marks = 35

final_marks = initial_marks - lost_marks

print("Final marks:", final_marks)

// 03 A warehouse has 2,500 boxes and sends 875 boxes to a store. Find the remaining boxes.
total_boxes = 2500
sent_boxes = 875

remaining_boxes = total_boxes - sent_boxes

print("Remaining boxes in the warehouse:", remaining_boxes)
// Additional Questions (Subtraction -)
// Predict the output:

let subtractA = "10";
let subtractB = 3;
let subtractResult = subtractA - subtractB;
console.log(subtractResult);
// Predict the output:

let subtractX = "20";
let subtractY = "5";
let subtractResult2 = subtractX - subtractY;
console.log(subtractResult2);
// Predict the output:

let subtractP = "abc";
let subtractQ = 1;
let subtractResult3 = subtractP - subtractQ;
console.log(subtractResult3);

// Predict the output:

let divideM = 10;
let divideN = 0;
let divideResult = divideM / divideN;
console.log(divideResult);
// Predict the output:

let val = 0 / 0;
console.log(val);

// 10
// 3. Multiplication *
// Write a JavaScript program to solve each problem:

// Q01 One notebook costs ₹45. Calculate the cost of buying 8 notebooks.
// Q02 A machine produces 120 bottles per hour. Calculate its production in 6 hours.
// Q03 A garden has 7 rows with 15 plants in each row. Find the total number of plants.
// Problem 1: Cost of Notebooks
let notebookCost = 45;
let totalNotebooks = 8;
let totalCost = notebookCost * totalNotebooks;

console.log("Total cost for 8 notebooks: ₹" + totalCost);


// Problem 2: Machine Bottle Production
let bottlesPerHour = 120;
let totalHours = 6;
let totalProduction = bottlesPerHour * totalHours;

console.log("Total bottles produced in 6 hours: " + totalProduction);


// Problem 3: Total Plants in a Garden
let totalRows = 7;
let plantsPerRow = 15;
let totalPlants = totalRows * plantsPerRow;

console.log("Total number of plants in the garden: " + totalPlants);

// 11// 5. Modulus %
// Write a JavaScript program to solve each problem:

// Q01 A teacher has 53 students and forms groups of 5. Find the number of students left over.
// Q02 A shop has 128 candies and packs 10 candies in each box. Find the number of candies left unpacked.
// Q03 A number is given by the user. Check whether it is even or odd using the modulus operator.
// Q04  A factory produces 237 toys and packs them in boxes of 6. Find how many toys are left after packing full boxes.
// Q05  A bus can carry 40 passengers. If 185 people are waiting, find how many people will be left after filling as many full buses as possible.

// Problem 1: Students left over
let totalStudents = 53;
let groupSize = 5;
let studentsLeft = totalStudents % groupSize;
console.log("Students left over: " + studentsLeft);

// Problem 2: Candies left unpacked
let totalCandies = 128;
let boxCapacity = 10;
let candiesLeft = totalCandies % boxCapacity;
console.log("Candies left unpacked: " + candiesLeft);

// Problem 3: Check whether a user-given number is even or odd
// Let's assume the user input number is 27 (you can change this value to test)
let userNumber = 27; 
if (userNumber % 2 === 0) {
    console.log(userNumber + " is an Even number.");
} else {
    console.log(userNumber + " is an Odd number.");
}

// Problem 4: Toys left after packing
let totalToys = 237;
let toysPerBox = 6;
let toysLeft = totalToys % toysPerBox;
console.log("Toys left after packing: " + toysLeft);

// Problem 5: Passengers left waiting
let totalPeople = 185;
let busCapacity = 40;
let peopleLeft = totalPeople % busCapacity;
console.log("People left waiting after full buses: " + peopleLeft);


// 12
// 6. Exponentiation **
// Write a JavaScript program to solve each problem:

// Find the volume of a cube with a side length of 6 cm using side ** 3.
// Q01 A bacteria culture doubles every hour. Calculate the number of bacteria after 4 hours using exponentiation (start with 1 bacterium: 1 * 2 ** 4).
// Q02 Calculate the total number of cells in a square arrangement with 9 cells on each side using side ** 2.
// Q03 Find the value of ( 5^4 ) (5 raised to the power 4) using the exponentiation operator.
// Q04 A digital image has 1,024 pixels on each side (square image). Find the total number of pixels using pixels ** 2.
// # Problem 1: Volume of a cube
side_cube = 6
volume_cube = side_cube ** 3
print("Volume of the cube:", volume_cube, "cm³")

// # Problem 2: Bacteria growth after 4 hours
initial_bacteria = 1
hours = 4
total_bacteria = initial_bacteria * (2 ** hours)
print("Number of bacteria after 4 hours:", total_bacteria)

// # Problem 3: Total number of cells in a square arrangement
side_cells = 9
total_cells = side_cells ** 2
print("Total number of cells in the square arrangement:", total_cells)

// # Problem 4: Value of 5 raised to the power of 4
base = 5
exponent = 4
power_value = base ** exponent
print("Value of 5^4:", power_value)

// # Problem 5: Total number of pixels in a square digital image
pixels_side = 1024
total_pixels = pixels_side ** 2
print("Total number of pixels in the square image:", total_pixels)

// 13
// Part B: Assignment Operators
// Use variables and assignment operators to solve the following. For each question, start with the given initial value and then apply the assignment operator as described. Print the final value.

// 1. Simple Assignment =
// Write a JavaScript program for each:

// 01 Store your age in a variable age and print it.
// 02 Store the price of a pen (₹15) in a variable penPrice and print it.
// 03 Store the number of days in a week in a variable daysInWeek and print it.
// 04 Store your city name in a variable city and print it.
// 05 Store the value of PI (3.14159) in a variable piValue and print it.
// Problem 1: Store age and print it
let assignedAge = 25;
console.log("Age: " + assignedAge);

// Problem 2: Store the price of a pen and print it
let penPrice = 15;
console.log("Price of a pen: ₹" + penPrice);

// Problem 3: Store the number of days in a week and print it
let daysInWeek = 7;
console.log("Days in a week: " + daysInWeek);

// Problem 4: Store your city name and print it
let city = "Mumbai"; 
console.log("City name: " + city);

// Problem 5: Store the value of PI and print it
let piValue = 3.14159;
console.log("Value of PI: " + piValue);


// 14
// 2. Add and Assign +=
// Start with the given value, then use += to update it:

// A student has 200 marks. He gets 35 more marks. Use += to update the total and print it.
// A savings account has ₹5,000. ₹1,200 is deposited. Use += to update the balance and print it.
// A phone battery is at 45%. It gets charged by 30%. Use += to update the battery percentage and print it.
// A game player has 1,250 points. He earns 375 more points. Use += to update the score and print it.
// A library has 840 books. 160 new books are added. Use += to update the total number of books and print it.

// Problem 1: Update student marks
let totalMarks = 200;
totalMarks += 35;
console.log("Updated Marks: " + totalMarks);

// Problem 2: Update savings account balance
let accountBalance = 5000;
accountBalance += 1200;
console.log("Updated Balance: ₹" + accountBalance);

// Problem 3: Update phone battery percentage
let batteryPercentage = 45;
batteryPercentage += 30;
console.log("Updated Battery: " + batteryPercentage + "%");

// Problem 4: Update game player points
let playerPoints = 1250;
playerPoints += 375;
console.log("Updated Score: " + playerPoints + " points");

// Problem 5: Update total library books
let totalBooks = 840;
totalBooks += 160;
console.log("Updated Total Books: " + totalBooks);

// 15

// 03Subtract and Assign -=
// Start with the given value, then use -= to update it:

// 01 A water tank has 1,000 litres. 375 litres are used. Use -= to update the remaining water and print it.
//02  A student has 500 rupees. He spends 180 rupees. Use -= to update the remaining money and print it.
//03 A phone battery is at 90%. It uses 45% during the day. Use -= to update the battery percentage and print it.
//04 A warehouse has 2,400 boxes. 950 boxes are sent out. Use -= to update the remaining boxes and print it.
// //05  A game player has 2,000 points. He loses 625 points. Use -= to update the score and print it.


// # Problem 1: Update remaining water tank capacity
water_tank_litres = 1000
water_tank_litres -= 375
print("Remaining Water:", water_tank_litres, "litres")

// # Problem 2: Update student's remaining money
student_rupees = 500
student_rupees -= 180
print("Remaining Money: ₹", student_rupees, sep="")

// # Problem 3: Update phone battery percentage
battery_percentage = 90
battery_percentage -= 45
print("Remaining Battery:", battery_percentage, "%", sep="")

// # Problem 4: Update remaining warehouse boxes
warehouse_boxes = 2400
warehouse_boxes -= 950
print("Remaining Boxes:", warehouse_boxes)

// # Problem 5: Update game player score after loss
player_points = 2000
player_points -= 625
print("Updated Score:", player_points, "points")


// 16
// 05 Multiply and Assign *=
// Start with the given value, then use *= to update it:

// 01 A population of a town is 5,000. It becomes 3 times larger. Use *= to update the population and print it.
// 02 A factory produces 120 units per day. Production becomes 4 times due to new machines. Use *= to update the daily production and print it.
// 03 A savings amount is ₹2,000. It doubles (becomes 2 times). Use *= to update the amount and print it.
// 04 A garden has 50 plants. After a season, the number of plants becomes 5 times. Use *= to update the total plants and print it.
// 05 A game score is 150. A bonus multiplies the score by 3. Use *= to update the score and print it.
// # Problem 1: Update town population
population = 5000
population *= 3
print("Updated Population:", population)

// # Problem 2: Update factory daily production
daily_production = 120
daily_production *= 4
print("Updated Daily Production:", daily_production, "units")

// # Problem 3: Update savings amount
savings = 2000
savings *= 2
print("Updated Savings: ₹", savings, sep="")

// # Problem 4: Update total garden plants
garden_plants = 50
garden_plants *= 5
print("Updated Total Plants:", garden_plants)

// # Problem 5: Update game score with a bonus
game_score = 150
game_score *= 3
print("Updated Score:", game_score, "points")


// 17
// 05 Divide and Assign /=
// Start with the given value, then use /= to update it:

// 01 A total of 1,200 metres of cloth is divided equally into 4 parts. Use /= to update the length of one part and print it.
// 02 A company has ₹80,000 budget. It is divided equally among 8 projects. Use /= to update the budget per project and print it.
// 03 A jar has 960 grams of sugar. It is divided equally into 6 packets. Use /= to update the sugar in one packet and print it.
// 04 A distance of 450 km is covered in 5 equal trips. Use /= to update the distance per trip and print it.
// 05 A total of 2,500 marks is divided equally among 10 students. Use /= to update the marks per student and print it.

// # Problem 1: Length of one cloth part
cloth_length = 1200
cloth_length /= 4
print("Length of one part:", cloth_length, "metres")

// # Problem 2: Budget per project
total_budget = 80000
total_budget /= 8
print("Budget per project: ₹", total_budget, sep="")

// # Problem 3: Sugar in one packet
sugar_weight = 960
sugar_weight /= 6
print("Sugar in one packet:", sugar_weight, "grams")

// # Problem 4: Distance per trip
total_distance = 450
total_distance /= 5
print("Distance per trip:", total_distance, "km")

// # Problem 5: Marks per student
total_marks = 2500
total_marks /= 10
print("Marks per student:", total_marks)


// 18
// # Problem 1: Candies left unpacked
candies = 137
candies %= 10
print("Candies left over:", candies)

// # Problem 2: Students left over
students = 250
students %= 7
print("Students left over:", students)

// # Problem 3: Days left after full weeks
days = 1000
days %= 7
print("Days left after full weeks:", days)

// # Problem 4: Chairs left over
chairs = 89
chairs %= 5
print("Chairs left over:", chairs)

// # Problem 5: Months left after full years
months = 365
months %= 12
print("Months left after full years:", months)


// 19
// Exponentiation and Assign **=
// A square garden has side 10 m; find its area using **=.
// A cube box has edge 4 cm; find its volume using **=.
// An image’s size factor is 3; find the total area growth factor using **=.

// # Problem 1: Area of a square garden (side^2)
side = 10
side **= 2
print("Area of the garden:", side, "sq. m")

// # Problem 2: Volume of a cube box (edge^3)
edge = 4
edge **= 3
print("Volume of the box:", edge, "cu. cm")

// # Problem 3: Total area growth factor (factor^2)
growth_factor = 3
growth_factor **= 2
print("Total area growth factor:", growth_factor)


// 20
// Part C: Comparison & Relational Operators
// For each question, declare variables, perform the comparison, and print true or false.
// Use meaningful variable names and add brief comments.

// 1. Loose Equality ==

// 01 Stored password is 1234, user enters "1234". Check if they are equal using ==.
// 02 User answer is 0, default answer is false. Check if they are equal using ==.
// 03 User input is "", submitted flag is false. Check if they are equal using ==.
// 04 Backend returns null, frontend has undefined. Check if both mean “no value” using ==.
// 05 Two devices send scores 500 and "500". Check if they are equal using ==.


// 21
// 02 Loose Inequality !=

// 01 Two discount codes are "SAVE10" and "SAVE20". Check if they are different using !=.
// 02  User role is "admin", default role is "guest". Check if they are not equal using !=.
// 03 Correct answer is 42, user answer is "40". Check if they are not equal using !=.
// 04 Email input is "", empty flag is false. Check if they are not equal using !=.
// 05 User ID is null, valid ID is 101. Check if they are not equal using !=.
// Problem 1: Different discount codes
let code1 = "SAVE10";
let code2 = "SAVE20";
console.log("Are discount codes different?", code1 != code2); 
// Output: true (They are completely different strings)

// Problem 2: User role vs default role
let userRole = "admin";
let defaultRole = "guest";
console.log("Is user role not guest?", userRole != defaultRole); 
// Output: true (They are different strings)

// Problem 3: Correct answer vs user answer
let correctAnswer = 42;
let userAnswer = "40";
console.log("Is the answer incorrect?", correctAnswer != userAnswer); 
// Output: true (Even after converting "40" to number 40, 42 is not equal to 40)

// Problem 4: Email input vs empty flag
let emailInput = "";
let emptyFlag = false;
console.log("Are they not equal?", emailInput != emptyFlag); 
// Output: false (Type coercion treats both empty string "" and false as 0, so they ARE loosely equal)

// Problem 5: User ID vs valid ID
let userId = null;
let validId = 101;
console.log("Is the user ID invalid?", userId != validId); 
// Output: true (null is not equal to 101)


// 22
//03 Strict Equality ===

// 01 Stored password is 1234, entered password is "1234". Check strict equality using ===.
// 02 Two account numbers are 1234567890 and 1234567890. Check if they are strictly equal.
// 03 Feature flag is true, required state is 1. Check if they are strictly equal.
// 04 Database value is null, cache value is undefined. Check strict equality.
// 05 Two scores are 85 and 85. Check if they are strictly equal.


// Problem 1: Stored password (number) vs entered password (string)
let storedPassword = 1234;
let enteredPassword = "1234";
console.log("Are passwords strictly equal?", storedPassword === enteredPassword);
// Output: false (Types are different: number vs string)

// Problem 2: Two numeric account numbers
let account1 = 1234567890;
let account2 = 1234567890;
console.log("Are account numbers strictly equal?", account1 === account2);
// Output: true (Both type and value match)

// Problem 3: Feature flag (boolean) vs required state (number)
let featureFlag = true;
let requiredState = 1;
console.log("Are flag and state strictly equal?", featureFlag === requiredState);
// Output: false (Types are different: boolean vs number)

// Problem 4: Database value (null) vs cache value (undefined)
let dbValue = null;
let cacheValue = undefined;
console.log("Are null and undefined strictly equal?", dbValue === cacheValue);
// Output: false (They are different types, even though they both represent "no value")

// Problem 5: Two numeric game scores
let score1 = 85;
let score2 = 85;
console.log("Are scores strictly equal?", score1 === score2);
// Output: true (Both type and value match)


// 23
// Strict Inequality !==

// 01 String ID is "101", number ID is 101. Check if they are strictly not equal.
// 02 Boolean status is true, numeric status is 1. Check if they are strictly not equal.
// 03 Password is "abc123", confirm password is "abc124". Check strict inequality.
// 04 Server data is null, local data is undefined. Check if they are strictly not equal.
// 05 Player IDs are 10 and 20. Check if they are strictly not equal.

// Problem 1: String ID vs Number ID
let strictInequalityStringId = "101";
let strictInequalityNumberId = 101;
console.log("Are IDs strictly not equal?", strictInequalityStringId !== strictInequalityNumberId);
// Output: true (Values match when converted, but types are different: string vs number)

// Problem 2: Boolean status vs Numeric status
let boolStatus = true;
let numStatus = 1;
console.log("Are statuses strictly not equal?", boolStatus !== numStatus);
// Output: true (Types are different: boolean vs number)

// Problem 3: Password vs Confirm password
let password = "abc123";
let confirmPassword = "abc124";
console.log("Are passwords strictly not equal?", password !== confirmPassword);
// Output: true (Both are strings, but the text values are completely different)

// Problem 4: Server data (null) vs Local data (undefined)
let serverData = null;
let localData = undefined;
console.log("Are null and undefined strictly not equal?", serverData !== localData);
// Output: true (They belong to entirely different data types)

// Problem 5: Player IDs 10 and 20
let player1 = 10;
let player2 = 20;
console.log("Are player IDs strictly not equal?", player1 !== player2);
// Output: true (Both are numbers, but the values are different)


// 24
// 05Greater Than >

// 01 Age is 20, voting age is 18. Check if the person can vote.
// 02 Cart total is 650, free shipping limit is 500. Check if shipping is free.
// 03 Player score is 1200, required score is 1000. Check if level is unlocked.
// 04 Monthly income is 40000, minimum required is 30000. Check if loan is approved.
// 05 Steps today are 11000, target is 10000. Check if target is exceeded.

// Problem 1: Check whether the person can vote
let personAge = 20;
let minimumVotingAge = 18;
console.log("Can the person vote?", personAge > minimumVotingAge);
// Output: true

// Problem 2: Check whether the cart qualifies for free shipping
let cartTotal = 650;
let freeShippingLimit = 500;
console.log("Does the cart qualify for free shipping?", cartTotal > freeShippingLimit);
// Output: true

// Problem 3: Check whether the player has unlocked the level
let playerScore = 1200;
let requiredScore = 1000;
console.log("Is the level unlocked?", playerScore > requiredScore);
// Output: true

// Problem 4: Check whether the income meets the loan requirement
let monthlyIncome = 40000;
let minimumIncome = 30000;
console.log("Does the income meet the loan requirement?", monthlyIncome > minimumIncome);
// Output: true

// Problem 5: Check whether the step target has been exceeded
let stepsToday = 11000;
let stepTarget = 10000;
console.log("Has the step target been exceeded?", stepsToday > stepTarget);
// Output: true

// 26

// 06 Less Than <

// Marks are 30, fail threshold is 35. Check if the student has failed.
// Expenses are 8000, budget is 10000. Check if expenses are under budget.
// Items left are 7, low stock limit is 10. Check if stock is low.
// Vehicle speed is 40, minimum speed is 50. Check if vehicle is too slow.
// Remaining time is 4 minutes, warning limit is 5. Check if warning is needed.
// Problem 1: Marks vs Fail threshold
let studentMarks = 30;
let failThreshold = 35;
console.log("Has the student failed?", studentMarks < failThreshold);

// Problem 2: Expenses vs Budget
let expenses = 8000;
let budget = 10000;
console.log("Are expenses under budget?", expenses < budget);

// Problem 3: Items left vs Low stock limit
let itemsLeft = 7;
let lowStockLimit = 10;
console.log("Is stock low?", itemsLeft < lowStockLimit);

// Problem 4: Vehicle speed vs Minimum speed
let vehicleSpeed = 40;
let minimumSpeed = 50;
console.log("Is the vehicle too slow?", vehicleSpeed < minimumSpeed);

// Problem 5: Remaining time vs Warning limit
let remainingTime = 4;
let warningLimit = 5;
console.log("Is a warning needed?", remainingTime < warningLimit);


// 27
// 06 Greater Than  or Equal >=


// 01 Age is 18, voting age is 18. Check if the person is eligible to vote.
// 02 Percentage is 75, minimum required is 75. Check if scholarship is granted.
// 03 User age is 14, minimum age is 13. Check if subscription is allowed.
// 04 Current score is 500, minimum score is 500. Check if player can proceed.
// 05 Experience is 3 years, required is 2 years. Check if candidate is eligible.

// Problem 1: Voting eligibility
let voterAge = 18;
let votingAge = 18;
console.log("Is the person eligible to vote?", voterAge >= votingAge);

// Problem 2: Scholarship criteria
let percentage = 75;
let minRequired = 75;
console.log("Is the scholarship granted?", percentage >= minRequired);

// Problem 3: Subscription age requirement
let userAge = 14;
let minAge = 13;
console.log("Is the subscription allowed?", userAge >= minAge);

// Problem 4: Game score threshold
let currentScore = 500;
let minScore = 500;
console.log("Can the player proceed?", currentScore >= minScore);

// Problem 5: Job candidate experience
let experienceYears = 3;
let requiredYears = 2;
console.log("Is the candidate eligible?", experienceYears >= requiredYears);


// 28

// 07 Less Than or Equal <=

// People in lift are 7, max capacity is 8. Check if it is safe to add one more.
// File size is 5 MB, max allowed is 5 MB. Check if upload is allowed.
// Participant age is 12, max junior age is 12. Check if they qualify as junior.
// Data used is 9.5 GB, limit is 10 GB. Check if user is within limit.
// Class strength is 40, max allowed is 40. Check if class is at valid capacity.

// Problem 1: Lift capacity safety check
let peopleInLift = 7;
let maxCapacity = 8;
console.log("Is it safe to add one more?", (peopleInLift + 1) <= maxCapacity);

// Problem 2: File size upload check
let fileSize = 5;
let maxAllowedSize = 5;
console.log("Is upload allowed?", fileSize <= maxAllowedSize);

// Problem 3: Junior age classification check
let participantAge = 12;
let maxJuniorAge = 12;
console.log("Do they qualify as a junior?", participantAge <= maxJuniorAge);

// Problem 4: Data usage tier check
let dataUsed = 9.5;
let dataLimit = 10;
console.log("Is the user within the limit?", dataUsed <= dataLimit);

// Problem 5: Class enrollment capacity check
let classStrength = 40;
let maxClassCapacity = 40;
console.log("Is the class at a valid capacity?", classStrength <= maxClassCapacity);

// 29
// 08 Part D: Logical Operators
// 1. Logical AND &&
// Write a JavaScript program for each:

// 01 Stored username is "admin" and password is 1234. Check if both are valid using && and print the result.
// 02  A user is logged in (isLoggedIn = true) and has permission (hasPermission = true). Check if they can access a page using &&.
// 03  A product is in stock (inStock = true) and its price is less than ₹1000 (price = 800). Check if it can be bought using &&.
// 04  A student has marks 75 and attendance 80. Passing requires marks greater than 65 and attendance greater than 70. Check using &&.
// 05 Two conditions: isWeekend = true and isHoliday = false. A party happens only if both are true. Check using &&.


// # Problem 1: Lift capacity safety check
people_in_lift = 7
max_capacity = 8
print("Is it safe to add one more?", (people_in_lift + 1) <= max_capacity)

// # Problem 2: File size upload check
file_size = 5
max_allowed_size = 5
print("Is upload allowed?", file_size <= max_allowed_size)

// # Problem 3: Junior age classification check
participant_age = 12
max_junior_age = 12
print("Do they qualify as a junior?", participant_age <= max_junior_age)

// # Problem 4: Data usage tier check
data_used = 9.5
data_limit = 10
print("Is the user within the limit?", data_used <= data_limit)

// # Problem 5: Class enrollment capacity check
class_strength = 40
max_class_capacity = 40
print("Is the class at a valid capacity?", class_strength <= max_class_capacity)


// 30
// Part D: Logical Operators

// 1. Logical AND &&
// Write a JavaScript program for each:

// 01 Stored username is "admin" and password is 1234. Check if both are valid using && and print the result.
// 02 A user is logged in (isLoggedIn = true) and has permission (hasPermission = true). Check if they can access a page using &&.
// 03 A product is in stock (inStock = true) and its price is less than ₹1000 (price = 800). Check if it can be bought using &&.
// 04 A student has marks 75 and attendance 80. Passing requires marks greater than 65 and attendance greater than 70. Check using &&.
// 05 Two conditions: isWeekend = true and isHoliday = false. A party happens only if both are true. Check using &&.

// Problem 1: Stored username and password validation
let enteredUser = "admin";
let enteredPass = 1234;
let isCredentialsValid = (enteredUser === "admin" && enteredPass === 1234);
console.log("Are both username and password valid?", isCredentialsValid);

// Problem 2: User login and page access permission check
let isLoggedIn = true;
let hasPermission = true;
let canAccessPage = (isLoggedIn && hasPermission);
console.log("Can the user access the page?", canAccessPage);

// Problem 3: Product purchase check based on stock and price
let inStock = true;
let price = 800;
let canBeBought = (inStock && price < 1000);
console.log("Can the product be bought?", canBeBought);

// Problem 4: Student qualification based on marks and attendance
let marks = 75;
let attendance = 80;
let hasPassed = (marks > 65 && attendance > 70);
console.log("Has the student passed?", hasPassed);

// Problem 5: Party validation rules
let isWeekend = true;
let isHoliday = false;
let partyHappens = (isWeekend && isHoliday);
console.log("Does the party happen?", partyHappens);


// 31
// 02 Logical OR ||
// Write a JavaScript program for each:

// 01 A user can login with either a correct password (passwordCorrect = true) or a valid OTP (otpValid = false). Check if login is allowed using ||.
// 02 A discount applies if the user is a member (isMember = false) or has a coupon (hasCoupon = true). Check using ||.
// 03 Entry is allowed if age is above 18 (age = 16) or height is above 150 cm (height = 155). Check using ||.
// 04 A form is valid if either email is given (emailGiven = true) or phone is given (phoneGiven = false). Check using ||.
// 05 A game level opens if score is above 1000 (score = 900) or time bonus is collected (timeBonus = true). Check using ||.

// Problem 1: Login via Password or OTP
let passwordCorrect = true;
let otpValid = false;
let loginAllowed = (passwordCorrect || otpValid);
console.log("Is login allowed?", loginAllowed);

// Problem 2: Discount application via Membership or Coupon
let isDiscountMember = false;
let hasCoupon = true;
let discountApplied = (isDiscountMember || hasCoupon);
console.log("Is discount applied?", discountApplied);

// Problem 3: Entry allowance via Age or Height
let age = 16;
let height = 155;
let entryAllowed = (age > 18 || height > 150);
console.log("Is entry allowed?", entryAllowed);

// Problem 4: Form validity via Email or Phone
let formEmailGiven = true;
let formPhoneGiven = false;
let formValid = (formEmailGiven || formPhoneGiven);
console.log("Is the form valid?", formValid);

// Problem 5: Level unlock via Score or Time Bonus
let gameScore = 900;
let gameTimeBonus = true;
let gameLevelOpens = (gameScore > 1000 || gameTimeBonus);
console.log("Does the game level open?", gameLevelOpens);



// 33
//03  Logical NOT !
// Write a JavaScript program for each:

// 01 A user is not banned (isBanned = false). Check if they can login by negating isBanned using !.
// 02 A task is not completed (isCompleted = false). Check if it is still pending using !.
// 03 A light is on (isOn = true). Check if it is off using !.
// 04 A subscription is not active (isActive = false). Check if the user cannot access premium content using !.
// 05 A file is not read‑only (isReadOnly = false). Check if it can be edited using !.

// Problem 1: Check if user can login (True if NOT banned)
let userIsBanned = false;
let canLogin = !userIsBanned;
console.log("Can the user login?", canLogin);

// Problem 2: Check if task is pending (True if NOT completed)
let isCompleted = false;
let isPending = !isCompleted;
console.log("Is the task still pending?", isPending);

// Problem 3: Check if light is off (True if NOT on)
let isOn = true;
let isOff = !isOn;
console.log("Is the light off?", isOff);

// Problem 4: Check if user cannot access premium content (True if NOT active)
let isActive = false;
let cannotAccessPremium = !isActive;
console.log("Is premium content blocked?", cannotAccessPremium);

// Problem 5: Check if file can be edited (True if NOT read-only)
let isReadOnly = false;
let canEdit = !isReadOnly;
console.log("Can the file be edited?", canEdit);


// 34

// 04 Mixed Logical Operators (&&, ||, !)
// Write a JavaScript program for each:

// A user can enter if they are a member (isMember = true) and not banned (isBanned = false). Check using && and !.
// A discount is given if the user is a student (isStudent = true) or a senior (isSenior = false), but not if they are banned (isBanned = true). Check using ||, &&, and !.
// A form is valid if name is given (nameGiven = true) and (email or phone is given: emailGiven = false, phoneGiven = true). Check using && and ||.
// Access is allowed if (user is admin isAdmin = true or has a token hasToken = false) and not suspended (isSuspended = false). Check using ||, &&, and !.
// A game level opens if score is above 1000 (score = 1200) and (time bonus collected timeBonus = false or extra life extraLife = true). Check using && and ||.

// Problem 1: Club entry check
let isMember = true;
let isBanned = false;
let canEnter = isMember && !isBanned;
console.log("1. Can the user enter?", canEnter);

// Problem 2: Discount evaluation
let isStudent = true;
let isSenior = false;
let isUserBanned = true; 
let discountGiven = (isStudent || isSenior) && !isUserBanned;
console.log("2. Is the discount given?", discountGiven);

// Problem 3: Form field validation
let nameGiven = true;
let emailGiven = false;
let phoneGiven = true;
let isFormValid = nameGiven && (emailGiven || phoneGiven);
console.log("3. Is the form valid?", isFormValid);

// Problem 4: System dashboard access
let isAdmin = true;
let hasToken = false;
let isSuspended = false;
let accessAllowed = (isAdmin || hasToken) && !isSuspended;
console.log("4. Is access allowed?", accessAllowed);

// Problem 5: Level progression unlock
let score = 1200;
let timeBonus = false;
let extraLife = true;
let levelOpens = (score > 1000) && (timeBonus || extraLife);
console.log("5. Does the game level open?", levelOpens);