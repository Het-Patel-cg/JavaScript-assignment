// SECTION 1 //

// 1. An object named book with three properties
const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  pages: 310
};

// 2. An object with a string, a number, and a boolean
const details = {
  name: "Notebook",  
  price: 5,           
  available: true     
};

// 3. A person object with different value types
const person = {
  name: "Maya",                
  age: 25,                         
  isStudent: true,                
  hobbies: ["reading", "drawing"], 
  address: {                       
    city: "Delhi",
    country: "India"
  }
};

// 4. An object with all six types, including a method
const example = {
  name: "Sample",                 
  count: 3,                         
  isActive: true,                   
  colors: ["red", "blue"],          
  info: { subject: "JavaScript" },  
  sayHello: function () {            
    return "Hello!";
  }
};

// 5. A student object with a greeting method
const greetingStudentObject = {
  name: "Aarav",
  greet: function () {
    return "Hello, my name is " + this.name + ".";
  }
};

console.log(greetingStudentObject.greet()); 


// SECTION 2 //

// 1. Put the name, age, and city into one object
const rahul = {
  name: "Rahul",
  age: 20,
  city: "Delhi"
};

// 2. Store product details in one object
const sectionTwoProduct = {
  name: "Notebook",
  price: 50,
  available: true
};

// 3. An object groups related information under one name.
// This makes it easier to read and manage than many separate variables.

// 4. Group related student and book details
const anika = {
  name: "Anika",
  age: 18,
  grade: 12
};

const sectionTwoBook = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  pages: 310
};

// 5.
const car = {
  make: "Toyota",
  model: "Corolla",
  year: 2022,
  color: "blue",
  isAutomatic: true
};



// SECTION 3 //


// 1. Create a student object using object literal syntax
const sectionThreeStudent = {
  name: "Aisha",
  age: 18,
  grade: 12
};

// 2. Create an empty object and add three properties
const sectionThreePerson = new Object();
sectionThreePerson.name = "Rahul";
sectionThreePerson.age = 20;
sectionThreePerson.city = "Delhi";

// 3. Create a Car constructor and use it to create two cars
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Honda", "Civic");

// 4. Store the same employee data using two approaches

// Object literal
const employee1 = {
  name: "Maya",
  jobTitle: "Designer",
  salary: 50000
};

// Constructor function
function Employee(name, jobTitle, salary) {
  this.name = name;
  this.jobTitle = jobTitle;
  this.salary = salary;
}

const employee2 = new Employee("Maya", "Designer", 50000);

// 5. Create three students and store them in an array
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
}

const greetingStudent = [
  new Student("Aisha", 18, 12),
  new Student("Rahul", 17, 11),
  new Student("Maya", 18, 12)
];

console.log(greetingStudent);


// SECTION 4 //


// // 1.
// Create a student object
let studentOne = {
    name: "Het",
    age: 20
};

// Access properties using dot notation
console.log(studentOne.name);
console.log(studentOne.age);



// // 2.
let studentTwo = {
    name: "Het",
    "student age": 20
};

// Access property using bracket notation
console.log(studentTwo["student age"]);


// // 3.
let studentThree = {
    name: "Het",
    age: 20,
    city: "Ahmedabad"
};

// Store property name in a variable
let property = "city";

// Access value using variable
console.log(studentThree[property]);

// // 4.
let studentFour = {
    name: "Het",
    age: 20,
    course: "BCA",
    city: "Ahmedabad",
    college: "ABC College"
};

// Using dot notation
console.log(studentFour.name);
console.log(studentFour.age);
console.log(studentFour.course);
console.log(studentFour.city);
console.log(studentFour.college);

// Using bracket notation
console.log(studentFour["name"]);
console.log(studentFour["age"]);
console.log(studentFour["course"]);
console.log(studentFour["city"]);
console.log(studentFour["college"]);

// // 5.
let studentFive = {
    name: "Het",
    age: 20,
    city: "Ahmedabad"
};

let studentFiveKey = "name";


console.log(studentFive[studentFiveKey]);
// console.log(studentFive["name"]);



// SECTION 5 //

// // 1.

let section5StudentOne = {
    name: "Het",
    age: 20
};

// Adding third property
section5StudentOne.city = "Ahmedabad";

console.log(section5StudentOne);

// // 2.

let section5StudentTwo = {
    name: "Het",
    age: 20
};

// Adding property with space
section5StudentTwo["student course"] = "BCA";

console.log(section5StudentTwo);


// // 3.

let section5StudentThree = {};

// Adding properties one by one
section5StudentThree.name = "Het";
section5StudentThree.age = 20;
section5StudentThree.city = "Ahmedabad";
section5StudentThree.course = "BCA";

console.log(section5StudentThree);


// // 4.

let section5StudentFour = {
    name: "Het"
};

// Normal property
section5StudentFour.age = 20;

// Property with space
section5StudentFour["student college"] = "ABC College";

console.log(section5StudentFour);


// // 5.

let section5StudentFive = {
    name: "Het"
};

// Dot notation
section5StudentFive.age = 20;
section5StudentFive.city = "Ahmedabad";

// Bracket notation
section5StudentFive["student course"] = "BCA";
section5StudentFive["student marks"] = 85;

console.log(section5StudentFive);



// SECTION 6 //

// // 1. 

let section6Student = {
    name: "Het",
    age: 19
};

// Updating age
section6Student.age = 20;

console.log(section6Student);



// // 2.
let student = {
    name: "Het",
    age: 19,
    city: "Surat"
};

// Dot notation
student.age = 20;

// Bracket notation
student["city"] = "Ahmedabad";

console.log(student);


// // 3.

let student = {
    name: "Het",
    age: 19,
    marks: 70
};

// Original object
console.log("Before Update:");
console.log(student);

// Updating properties
student.age = 20;
student.marks = 90;

// Updated object
console.log("After Update:");
console.log(student);


// // 4.
let student = {
    age: 20
};

console.log(student);

// Changing number into string
student.age = "Twenty";

console.log(student);
console.log(typeof student.age);


// // 5.
let student = {
    name: "Het",
    age: 19
};

// New values
let newName = "Rahul";
let newAge = 21;

// Updating object
student.name = newName;
student.age = newAge;

console.log(student);


// SECTION 7

// // 1.


let student = {
    name: "Het",
    age: 20,
    city: "Ahmedabad"
};

// Delete age
delete student.age;

console.log(student);


// // 2.
let student = {
    name: "Het",
    age: 20
};

// Delete property that does not exist
let result = delete student.city;

console.log(result);
console.log(student);



// // 3.
let student = {
    name: "Het",
    age: 20,
    city: "Ahmedabad",
    course: "BCA"
};

// Delete two properties
delete student.age;
delete student.city;

console.log(student);


// //4.

let student = {
    name: "Het",
    age: 20
};

// Check property
if ("age" in student) {
    delete student.age;
}

console.log(student);


// //5.
let student = {
    name: "Het",
    age: 20
};

// Delete age
delete student.age;

// Access deleted property
console.log(student.age);


// SECTION 8

//1. Create an object that contains an array as one of its properties.

let student = {
    name : "Het",
    age : 18,
    marks : [100, 100, 100, 100, 100]
};



//2. Create an object that contains another object inside it.

let student = {
    name : "Het",
    age : 18,
    marks : {
        maths : 100,
        HTML : 100,
        CSS : 100,
        JavaScript : 100
    }
};



//3. Create a product object that has an array of colors and a nested manufacturer object.

let product = {
    colors : ["Red", "Yellow", "Green"],
    manufacturer : {
        name : "Birla",
        product : "Birla Opus"
    }
};



//4. Add a method to an object that returns information using other properties of the same object.

let student = {
    name : "Het",
    age : 18,
    greet : function() {
        return "Hello, " + student.name
    }
};



//5. Create one object that contains a string, number, array, nested object, and a method. Call the method and print selected values.


let student = {
    name : "Het",
    age : 18,
    marks : [100, 100, 100, 100, 100],
    parents : {
        father : "Kirti",
        mother : "Jhanvi"
    },
    greet : function() {
        return "Hello, " + student.greet
    }
};
console.log(student.greet());
console.log(student.name);
console.log(student.age);
console.log(student.marks);
console.log(student.parents);



// SECTION 9 //


// 1. Create an object with a method that prints a simple message.

let student = {
    name : "Mohit",
    greet : function() {
        return "Hello " + this.name
    }
};
console.log(student.greet());



// 2. Create an object with a method that uses this to access the object’s name.

let student = {
    name : "Mohit",
    age : 17,
    greet : function() {
        return "Hello " + this.name
    }
};
console.log(student.greet());



// 3.  Create a student object with a method getDetails that returns name and marks using this.

let student = {
    name : "Mohit",
    marks : 100,
    getDetails : function() {
        return this.name + " " + this.marks
    }
};
console.log(student.getDetails());



// 4. Write a method that checks whether a student has passed (marks >= 40) using this.

let student = {
    name : "Mohit",
    marks : 100,
    hasPassed : function() {
        return this.marks >= 40
    }
};
console.log(student.hasPassed());



// 5. Create an object with two methods: one returns the full name and the other checks adult status using this.

let student = {
    firstname : "Mohit",
    lastName : "Kumar",
    age : 17,
    fullname : function(){
        return this.firstname + " " + this.lastName
    },
    adultStatus : function(){
        return this.age >= 18
    }
};



// SECTION 10 //

//1. Use a for...in loop to print all keys of an object.

let student = {
    name : "Het",
    age : 18
}
for (let key in student) {
    console.log(key)
};



// 2. Use a for...in loop to print all values of an object.

let student = {
    name : "Het",
    age : 18
}
for (let key in student) {
    console.log(student[key])
};



// 3. Write a for...in loop that prints both key and value in the format key: value.

let student = {
    name : "Het",
    age : 18
}
for (let key in student) {
    console.log(`${key}: ${student[key]}`)
};



// 4. Count the total number of properties in an object using a for...in loop.

let student = {
    name : "Het",
    age : 18
}
let propertiesCount = 0
for (let key in student) {
    propertiesCount += 1
};
console.log(propertiesCount)



// 5. Write a loop that prints only those properties whose values are numbers.

let student = {
    name : "Het",
    age : 18
};
for (let key in student) {
    if (typeof(student[key]) == "number") {
        console.log(student[key])
    }
};





// SECTION 11 //

//1. Create a student object that contains an address object with city and pincode.

let student = {
    name : "Het",
    age : 18,
    address : {
        city : "Jaipur",
        pincode : 302012
    }
};



// 2. Access and print the city from a nested address object.

let student = {
    name : "Het",
    age : 18,
    address : {
        city : "Jaipur",
        pincode : 302012
    }
};
console.log(student.address.city)



// 3. Create a company object with a nested address and an array of employees.

let company = {
    address : {
        city : "Ahmedabad",
        state : "Gujrat"
    },
    employees : ['A', 'B', 'C', 'D']
};



// 4. Use a for...in loop to print all properties of a nested object.

let student = {
    name : "Het",
    age : 18,
    address : {
        city : "Jaipur",
        pincode : 302012
    }
};
for (let key in student.address) {
    console.log(`${key}: ${student.address[key]}`)
};



// 5. Create a deeply nested object (object inside object inside object) and access the innermost value.

let student = {
    name : "Het",
    age : 18,
    address : {
        houseNumber : 2886372,
        country : "India",
        location : {
            state : "Rajasthan",
            city : "Jaipur"
        }
    }
};
for (let key in student.address.location) {
    console.log(student.address.location[key])
}



// SECTION 12 //


//1. Create an array of three student objects and print the name of the first student.

let studentList = [
    {name : "sehiuhse", age : 27},
    {name : "baufb", age : 27},
    {name : "aiuhf", age : 18}
];
console.log(studentList[0].name)



//2. Loop through an array of student objects and print name and marks of each.

let studentsWithMarks = [
    {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
    {name : "baufb", age : 27, marks : [28, 63, 27]},
    {name : "aiuhf", age : 18, marks : [26, 73, 27]}
];
for (let i = 0; i < studentsWithMarks.length; i++) {
    console.log(studentsWithMarks[i].name)
    console.log(studentsWithMarks[i].marks)
};



//3. Create an array of product objects and print the names of all products.

let products = [
    {name : "kseuh", price : 271392},
    {name : "useidj", price : 3276},
    {name : "vbkdsks", price : 23652}
]
for (let i = 0; i < products.length; i++) {
    console.log(products[i].name)
};



//4. From an array of student objects, find and print the student with the highest marks.

let students = [
    {name : "sehiuhse", age : 27, marks : 38},
    {name : "baufb", age : 27, marks : 58},
    {name : "aiuhf", age : 18, marks : 82}
];
let maximumMarks = -Infinity;
let maximumMarksStudent = "";
for (let i = 0; i < students.length; i++) {
    if (students[i].marks > maximumMarks) {
        maximumMarks = students[i].marks
        maximumMarksStudent = students[i].name
    }
};
console.log(maximumMarksStudent);



//5. Create an array of five student objects and calculate the average marks of all students

let studentsForAverage = [
    {name : "sehiuhse", age : 27, marks : [83, 28, 36]},
    {name : "baufb", age : 27, marks : [28, 63, 27]},
    {name : "aiuhf", age : 18, marks : [26, 73, 27]},
    {name : "aiuhf", age : 18, marks : [26, 83, 36]},
    {name : "aiuhf", age : 18, marks : [93, 8, 65]}
];
for (let i = 0; i , i < students.length; i++) {
    let averageMarks = 0
    for (let j = 0; j < students[i].marks.length; j++) {
        averageMarks += students[i].marks[j];
    }
    console.log(averageMarks / 3)
};




// SECTION 13 //

// 1. Write one example where an object is the correct choice.




// 2. Write one example where an array is the correct choice.

// Use an array when you want to store multiple entities or values.





let arr = ["Atomic Habits", "The Psycology of Money", "Dot it Today"]
let obj = {
    title : "Atomic Habits",
    author : "James Clear"
};



// 3. Create a constructor function named Car that accepts brand and model, then create two car objects using it.

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
};
let obj1 = new Car("Maruti", "Omni");
let obj2 = new Car("TATA", "Thar");



// 4. Explain the main difference between an object and an array in one or two lines with examples.

// Object store data in key-value pair whereas, array store multiple data.



// 5. Given a real-world situation (list of employees vs details of one employee), decide whether to use an object or an array and justify.

// Names of all students in a class => Array
// Details of a student => Object




// SECTION 14 //

//1. Check whether a property named "age" exists in an object using the in operator.

let student = {
    name : "Het",
    age : 18
};
console.log("age" in student);



//2. Use Object.keys() to print all keys of an object.

let student = {
    name : "Het",
    age : 18,
    course : "B.Tech"
};
console.log(Object.keys(student));



//3. Use Object.values() and Object.entries() on the same object and print both results.

let student = {
    name : "Het",
    age : 18,
    course : "B.Tech"
};
console.log(Object.values(student));
console.log(Object.entries(student));



//4. Write code that prints the value of a property only if it exists, otherwise prints “Not found”.

let student = {
    name : "Het",
    age : 18
}
if (student.name) {
    console.log("Found")
} else {
    console.log("Not found")
};



//5. Create an object and write a program that prints the number of properties it has using Object.keys().

let student = {
    name : "Het",
    age : 18,
    course : "B.Tech"
};
console.log(Object.keys(student).length);





// SECTION 15 //

// 1. Create a student object with a scores array and a method that returns the total of all scores.

let student = {
    scores : [28, 83, 36, 48, 36],
    total : function() {
        let totalSum = 0
        for (let score = 0; score < this.scores.length; score++) {
            totalSum += this.scores[score]
        }
        return totalSum
    }
};



// 2. Modify the getAverage method so that it works for any number of scores.

let student = {
    name : "Mohit",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i]
        }
        return total / this.marks.length
    }
};



// 3. Create an object with a method that returns both total and average of marks.

let student = {
    name : "Mohit",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i]
        }
        return `Total => ${total}
        Average =>  ${total / this.marks.length}`
    }
};



// 4. Write a method that returns the highest score from the scores array using this.

let student = {
    name : "Mohit",
    age : 17,
    marks : [100, 100, 100, 100, 100, 100],
    HighestMarks : function(){
        let maximunMarks = -Infinity
        for (let i = 0; i < this.marks.length; i++) {
            if (this.marks[i] > maximunMarks) {
                maximunMarks = this.marks[i]
            }
        }
        return maximunMarks
    }
};



// 5. Create a student object with name, scores array, and two methods: one for average and one for grade (A/B/C based on average).

let student = {
    name : "Mohit",
    scores : [100, 100, 100, 100, 100, 100],
    getAverage : function(){
        let total = 0
        for (let i = 0; i < this.marks.length; i++) {
            total += this.marks[i]
        }
        return total / this.marks.length
    },
    grade : function() {
        average = this.getAverage()
        if (average >= 75) {
            return "A"
        } else if (average >= 50) {
            return "B"
        } else {
            return "C"
        }
    }
};





// SECTION 16


//1. Show the wrong and correct way of accessing a property when the key is stored in a variable.

let student = {
    name : "Het",
    age : 18
};
let key = "name"
console.log(student.key)       //Incorrect Way
console.log(student[key])      //Correct Way



//2. Create an object that has a property with a space in its key and access it correctly.

let student = {
    "full name" : "Patel Het",
    age : 18
};
console.log(student["full name"]);



//3. Explain why we should not depend on the order of properties in an object. Give a short example.

// We should not depend on the order of properties in an object because we access properties of an object by their key's and not by their index.



//4. Write code that incorrectly uses this and then correct it.

let student = {                         //Incorrect Code
    name : "Het",
    age : 18,
    greet : function() {
        return "Hello " + student.name
    }
}

let student = {                          //Correct Code
    name : "Het",
    age : 18,
    greet : function() {
        return "Hello " + this.name
    }
}



//5. Identify and fix three common mistakes in a given incorrect object-related code snippet (you can create the incorrect code yourself).


let student = {                             //Incorrect Code
    "full name" : "Patel Het",
    age : 18,
    greet : function() {
        return "Hello " + student["full name"]
    }
}

let student = {                             //Correct Code
    "full name" : "Patel Het",
    age : 18,
    greet : function() {
        return "Hello " + student["full name"]
    }
}