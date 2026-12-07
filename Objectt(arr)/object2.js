// SECTION 1 //


//1. Create a number variable and assign it to a second variable. Change the value of the second variable and print both. Write one sentence explaining why the first variable did not change.

let number3 = 13;
let number4 = number3;
number4 = 17;
console.log(number1, number2)
// The first vriable did not change as it's datatype is number which is a primitive datatype, so variable `number2` will copy the value of `number1` and not it's reference.



// 2. Take a string variable, assign it to another variable, then completely replace the value of the second variable with a different string. Print both variables and state whether they still share the same value or not.

let string1 = "Het";
let string2 = string1;
string2 = "Shisui";
console.log(string1, string2)
// `string1` and `string2` will not share the same value



// 3. Create a boolean variable set to true. Assign it to a second variable and then set the second variable to false. Print both variables and explain in one line what this tells you about how primitive values are stored.

let isStudent = true;
let isAdult = isStudent;
isAdult = false;
console.log(isStudent, isAdult)
// Primitive values are stored by copying the data of the variables.



// 4. Write a short program that shows a primitive value being copied and then modified independently. After the code, write two lines describing the difference between storing a value and storing a reference.

let number1 = 13;
let copiedNumber = number1;
copiedNumber = 17;
// in storing a value, changing the data of one variable dosen't change the data of other variables.
// in storing a reference, changing the data of one variable also change the data of other variables.




// SECTION 2 //

//1. Create an object that stores a student’s name and age. Assign the object to a second variable. Print both variables. Then write one sentence explaining what each variable actually holds in memory.

let studentFirst = {
    name : "Het",
    age : 18
};
let studentSecond = studentFirst;
console.log(studentFirst, studentSecond);
// `student1` stores the data in memory whereas, `student2` stores the referemce of the data in momory.



//2. Create an object with three properties. Assign it to two more variables so that three variables point to the same object. Change one property using the third variable and print the object using the first variable. Explain why the change is visible.

let studentA = {
    name :"Het",
    age : 18,
    course : "CSE"
};
let studentB = studentA;
let studentC = studentA;
studentC.name = "NA";
console.log(studentA);
//The change is visible because object is a non-primitive datatype, so `student2` and `student3` only store the reference of the data. So change in any variable will be visible in all variables.



//3. Draw (or clearly describe in text) the memory situation after this code runs:
// var student = { name: "Vikram", age: 19 };
// var temp = student;
// Show what lives in the variable and what lives in the actual memory location.

//Reference of the data lives in the variables whereas the data lives in the actual memory.



//4. Create an object and three different variables that all refer to it. Change different properties through different variables and print the final state of the object from any one of the variables.

let studentX = {
    name :"Het",
    age : 18,
    course : "CSE"
};
let studentY = studentX;
let studentZ = studentX;
studentZ.name = "NA";
console.log(studentX);





// SECTION 3 //

//1. Create an object with name and marks. Assign it to a second variable using =. Change the marks through the second variable and print both objects. Write one clear sentence stating whether a new object was created or not.

let studentMarks = {
    name : "Het",
    marks : 100
};
let studentMarksCopy = studentMarks;
studentMarksCopy.marks = "NA";
console.log(studentMarks)
console.log(studentMarksCopy)
// No, a new object was not created.



//2. Write code that starts with one object and creates a second variable by simple assignment. Modify a property through the new variable. Then answer: How many objects exist in memory after the assignment?

let studentAssignment = {
    name :"Het",
    age : 18,
    course : "CSE"
};
let studentAssignmentCopy = studentAssignment;
// Only 1 object exists in the memory



//3. Create two variables that point to the same object through assignment. Re-assign a completely new object to the second variable. Print both variables and explain what happened to the original object.

let studentOriginal = {
    name :"Het",
    age : 18
};
let studentReplacement = studentOriginal;
studentReplacement = {
    name : "NA",
    marks : "NA"
};
console.log(studentOriginal);
console.log(studentReplacement);
// The original object remains same.



//4. Write a short comparison: show the result of assigning a number versus assigning an object. After both cases, state in one line what the assignment operator actually copies in each case.

let primitiveNumber = 13;
let number2 = primitiveNumber;
//the assignment operator copy the data

let comparisonStudent = {
    name :"Het",
    age : 18
};
let comparisonStudentCopy = comparisonStudent;
//the assignment operator copt the reference of the data






// SECTION 4 //

//1. Create an object and two references to it. Change the name property through the first reference and the marks property through the second reference. Print the object once and confirm both changes are present.

let studentWithRefs = {
    name : "Het",
    marks : 100
};
let student1 = studentWithRefs
let student2 = studentWithRefs;
student1.name = "NA";
student2.marks = "NA";
console.log(studentWithRefs);



//2. Start with this code and complete it so that both variables end up showing the updated values:
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
// Then change two different properties using the two different variables and print the final object.

var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;
s1.name = "Het";
s2.marks = 100;
console.log(s1);



//3. Create three variables that all refer to the same student object. Update the name using the first variable, the course using the second variable, and the marks using the third variable. Print the object from any variable to show the combined result.

let student1 = {
    name : "Het",
    course : "CSE",
    marks : 100
};
let student2 = student1;
let student3 = student1;
student1.name  = "NA";
student2.course = "NA";
student3.marks = "NA";
console.log(student1);



//4. Create an object, make a second reference, and then change a property through the second reference. Immediately after that, re-assign a brand new object to the second reference. Print both variables and explain which changes affected the original object.

let studentObject = {
    name : "Het",
    age : 18
};
let student1 = studentObject;
student1.name = "NA";
student1 = {
    name : "Het",
    age : 18,
    course : "CSE"
};
console.log(studentObject)
console.log(student1)
//The changes we did before assigning a new object to the variable did changes to the oiginal object.




// SECTION 5 //

//1. Create a student profile object with name, course, and marks. Create a second variable that holds a reference to the same profile (as if it is used for display). Update the marks through the display variable and print both the original profile and the display variable.

let studentProfile = {
    name : "Het",
    course : "CSE",
    marks : 100
};
let studentProfile2 = studentProfile;
studentProfile2.marks = "NA";
console.log(studentProfile)
console.log(studentProfile2)



//2. Simulate a CodingGita system where the same student profile is accessed from two places. Change the course name from one place and the marks from the other place. Print the final profile to show that both places see the latest data.

let studentProfile1 = {
    name : "Het",
    age : 18,
    marks : 100,
    course : "CSE"
};
let studentProfile2 = studentProfile1;
studentProfile1.course = "NA";
studentProfile2.marks = "NA";
console.log(studentProfile1)



//3. Create a profile object. Make two additional references to it. Change the name through the first reference and the marks through the second reference. Print the original profile and confirm both updates are visible.

let profile = {
    name : "Het",
    age : 18,
    marks : 100
}
let profile1 = profile;
let profile2 = profile;
profile1.name = "NA";
profile2.marks = "NA";
console.log(profile);



//4. Write a short scenario: a student’s marks are updated from a “result display” screen that holds only a reference to the main profile. Show with code that the main profile also reflects the new marks, and explain why this happens in one sentence.

let studentMarksMain = {
    name : "Het",
    age : 18,
    marks : 100
};
let studentMarksResult = studentMarksMain;
studentMarksResult.marks = "NA";
console.log(studentMarksMain);
// a non-primitive datatype only store reference of another non-primitive datatype, and not copy it's code. So when changes are done in a reference, changes happen in all references.





// SECTION 6 // 

//1. Create an array of three numbers. Assign it to a second variable. Add a new number using the second variable and print both arrays. Write one sentence stating what this proves about arrays.

let arr1ReferenceExample = [10, 20, 30];
let arr2ReferenceExample = arr1ReferenceExample;
arr2ReferenceExample.push(40);
console.log(arr1ReferenceExample);
console.log(arr2ReferenceExample);
//This proves that arrays only copy reference of the data and not copy the data.



//2. Create an array and a second reference to it. Change the value at index 0 through the second reference. Print the original array and explain why the change appears there.

let arr1Index = [10, 20, 30, 40, 50];
let arr2Index = arr1Index;
arr2Index[0] = 0;
console.log(arr1Index)
//The changes appeared because arrays only copy reference of the data and not copy the data.



//3. Start with an array. Create a second variable by assignment. Use push on one variable and pop on the other. Print the final array from both variables and state how many arrays actually exist in memory.

let arr1PushPop = [10, 20, 30, 40, 50];
let arr2PushPop = arr1PushPop;
arr1PushPop.push();
arr2PushPop.pop();
console.log(arr1PushPop);
console.log(arr2);
// 1 array actually exist in memory.



//4. Create two variables that point to the same array. Modify the array using both variables in different ways (index change and adding an element). Print the array once at the end and confirm all changes are present.

let arr1Modified = [10, 20, 30, 40, 50];
let arr2Modified = arr1Modified;
arr1Modified.push(20);
arr2Modified[3] = 100;
console.log(arr2Modified);





// SECTION 7 //

//1. Create a student object with name and marks. Manually create a second independent object by copying each property one by one. Change the marks in the second object and print both objects to prove they are separate.

let student1 = {
    name : "Het",
    marks : 100
};
let student2 = {
    name : "Het",
    marks : 100
};
student2.marks = "NA";
console.log(student1);
console.log(student2);



//2. Write code that creates an object and then builds a true independent copy without using the assignment operator. After creating the copy, change two properties in the copy and show that the original object stays the same.

let student1 = {
    name : "Het",
    age : 18
};
let student2 = {
    name : "Het",
    age : 18
};
console.log(student1);
console.log(student2);



//3. Create an object. First make a reference copy using = and show that changing it affects the original. Then create a manual independent copy of the same original object and show that changing the manual copy leaves the original untouched.

let student1 = {
    name : "Het",
    age : 18
};
let student2 = student1;
student2.name = "NA";
console.log(student1);

let student3 = {
    name : "Het",
    age : 18
};
student3.age = "NA";
console.log(student1);



//4. Write a small function that receives an object and returns a new object with the same property values (manual copy). Call the function, change a property in the returned object, and prove the original object was not modified.

let objectToClone = {
    key1 : "value1",
    key2 : "value2"
};
function objectClonner(object) {
    let newObject = {}
    for (let key in object) {
        newObject[key] = object[key]
    }
    return newObject
};
let clonedObject = objectClonner(objectToClone);
clonedObject.key1 = "value100";
console.log(objectToClone);
console.log(clonedObject);






// SECTION 9

//1. Write code that makes the common mistake of assuming var a = b creates a new independent object. Then correct the same code by creating a true independent copy and show the difference in behavior.

var a = [10, 20, 30, 40, 50];
var b = a;
b[2] = 100;
console.log(a);       // Common Mistake

var b = []
for (let i in a) {
    b.push(i)
};
b[1] = 500;
console.log(a);       // Correct Method



//2. Create an array and assign it to a second variable. Modify the array through the second variable (this is the common mistake). Then create a correct independent copy of the original array by manually pushing each element into a new array and prove the two arrays are now separate.

let arr1 = [10, 20, 30, 40, 50];
let arr2 = arr1;            // Common Mistake

var b = []
for (let i in a) {
    b.push(i)
};
b[1] = 500;
console.log(a);       // Correct Method



//3. Create two different objects that happen to have the same property values. Compare them using === and print the result. Explain in one sentence why the comparison returns false.

let object1 = {
    name : "Het",
    age : 18
};
let object2 = {
    name : "Het",
    age : 18
};
console.log(object1 === object2);
//strict comparison return false because the two object, even if having the same properties are stored in different memories.



//4. Write a function that receives an object and changes one of its properties. Call the function with a student object and then print the original object outside the function. Explain why the original object shows the change even though it was not returned from the function.

function objectChanger(object) {
    object.name = "NA"
};
let student = {
    name : "Het",
    age : 18
};
objectChanger(student);
console.log(student);
// The original object shows the change even though it was not returned from the function because object is a reference type and store only the reference of the data.