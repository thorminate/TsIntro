// #region VARIABLES

// Variables can be thought of as a container for a value. They are used to store data in a program.

// It is customary to use camelCase for variable names.

// In TypeScript, variables are declared using the `let` keyword, followed by the variable name and an optional type annotation.

let variableName: string = "Hello, world!";

// Whenever you declare a variable, TypeScript will infer its type based on the value you assign to it unless you provide a type annotation like in the example above.

// Here is an example without a type annotation:

let variableName2 = "Hello, world!";

// As you can see, TypeScript will infer the type of the variable based on the value you assign to it. This is called type inference.

// Additionally, you cannot declare a variable with the same name of a variable that has already been declared.

// #endregion

// #region CONSTANTS

// Constants are similar to variables, but they are declared using the `const` keyword instead of `let`.

const constantName: string = "Hello, world!";

// Constants cannot be re-assigned, and alike variables, you cannot declare a constant with the same name of a constant that has already been declared.

// Try uncommenting the line below:

// constantName = 'Hello, world!';

// As you can see, this emits an error.

// #endregion

// #region TYPES

// Type annotations are used to specify the type of a variable, constant, or function parameter.

// Here is an example of a type annotation:

type StringOrNumber = string | number;

// The ´|´ operator is used to create a union type, which is a type that can be any of the types on either side of the ´|´.

// We use the ´type´ keyword to create a new type called StringToNumberFunction, which is a function that takes a string as a parameter and returns a number.

// Types do not do anything at runtime, that is to say, they do not affect the behavior of the program, only providing you with hints to help you write better code.

// #endregion

// #region FUNCTIONS

// Functions are blocks of code that perform a specific task.

// Here is an example of a function that takes a string as a parameter and returns a number:

function stringToNumber(input: string, base?: number): number {
  return parseInt(input, base);
}

// We use the ´function´ keyword to create a new function called stringToNumber, which is a function that takes a string as a parameter and returns a number.

// Everything within the parentheses is the parameter list. This defines what you need to pass to the function for it to run.

// The parameter list is separated by commas. The ´input parameter is a string, and the ´base´ parameter is a number. Types are specified after the parameter name, separated by colons.

// Now what is that question mark? It is an optional parameter. This means that the ´base´ parameter is optional, which allows you to call the function without that specific parameter passed.

// Functions are called by using their name followed by parentheses and any arguments you want to pass to it.

stringToNumber("123", 10); // returns 123

// As you can see, the arguments are separated by commas.

// #endregion

// #region CONSOLE

// The console is a built-in object that allows you to print messages to the console.

console.log("Hello, world!");

// This will print "Hello, world!" to the console.

console.log(stringToNumber("123", 10));

// You can also put any other value into the console.log function, such as an object, an array or even a function.

// #endregion

// #region DATA TYPES

// There are several data types in TypeScript.

// Strings are used to represent text, this allows for any unicode character, including emojis.

const myString: string = "Some text";

// Strings have to be enclosed in quotes.
("double quotes");
("single quotes");
`backticks`;

// Numbers are used to represent numbers, both integers and decimal alike.

const myNumber: number = 123;

// Booleans are used to represent true or false values.

const myBoolean: boolean = true;

// Arrays are used to store a list of values.

const myArray: number[] = [1, 2, 3];

// Objects are used to store a collection of key-value pairs.

const myObject: { name: string; age: number } = { name: "John", age: 30 };

// #endregion

// #region FALSY VALUES

// Falsy values are values that are considered false in a boolean context.

// Here are some examples of falsy values:

// false
// 0
// ""
// null
// undefined

// #endregion

// #region BOOLEAN EXPRESSIONS

// Boolean expressions are used to evaluate a condition and return a boolean value.

// There is a plethora of other boolean operators, here are a few:

// && (and)
// || (or)
// ! (not)
// == (equal)
// != (not equal)
// < (less than)
// > (greater than)
// <= (less than or equal to)
// >= (greater than or equal to)

// Here is an example of a more complex boolean expression:

const myBooleanExpression2: boolean = myString.length > 0 && myNumber > 0;

// This is true if both myString is not empty and myNumber is greater than 0, and false if either condition is false.

const myBooleanExpression3: boolean = myString.length > 0 || myNumber > 0;

// This is true if either myString is not empty OR myNumber is greater than 0, and false if both conditions are false.

const myBooleanExpression4: boolean = !myBoolean;

// This is true if myBoolean is false, and false if myBoolean is true.

const myBooleanExpression5: boolean = myString == "Hello, world!";

// This is true if myString is equal to 'Hello, world!', and false if myString is not equal to 'Hello, world!'.

const myBooleanExpression6: boolean = myString != "Hello, world!";

// This is true if myString is not equal to 'Hello, world!', and false if myString is equal to 'Hello, world!'.

const myBooleanExpression7: boolean = myNumber < 10;

// This is true if myNumber is less than 10, and false if myNumber is greater than or equal to 10.

const myBooleanExpression8: boolean = myNumber > 10;

// This is true if myNumber is greater than 10, and false if myNumber is less than or equal to 10.

const myBooleanExpression9: boolean = myNumber <= 10;

// This is true if myNumber is less than or equal to 10, and false if myNumber is greater than 10.

const myBooleanExpression10: boolean = myNumber >= 10;

// This is true if myNumber is greater than or equal to 10, and false if myNumber is less than 10.

// Using the ! operator on a non-boolean value will make it check if the value is falsy, being true if the value is falsy, and false if the value is truthy.

const myBooleanExpression11: boolean = !myString;

// This is true if myString is falsy (empty), and false if myString is truthy (not empty).

// And by extension you can then invert that expression, making it true if the value is truthy, and false if the value is falsy.

const myBooleanExpression12: boolean = !!myString;

// This is true if myString is truthy (not empty), and false if myString is falsy (empty).

// #endregion

// #region IF STATEMENTS

// If statements are used to control the flow of a program.

// Here is an example of a simple if statement:

if (myBoolean) {
  console.log("myBoolean is true");
}

// This would print "myBoolean is true" if myBoolean is true.

// You can also use if statements with falsy and truthy values.

if (myString) {
  console.log("myString is truthy");
} else {
  console.log("myString is falsy");
}

// This would print "myString is truthy" if myString is not empty, and "myString is falsy" if myString is falsy, see the section on falsy values.

// ´else´ statements are used to check multiple conditions, given that the previous if statement is false. These can be chained indefinitely.

// Here is an example of a more complex if statement:

if (!!myString) {
  console.log("myString is truthy");
} else {
  console.log("myString is falsy");
}

// This would print "myString is truthy" if myString is not empty, and "myString is falsy" if myString is falsy, see the section on falsy values.

// ´else if´ statements are used to check a custom condition, given that the previous if statement is false. Similarly to the ´else` statement, these can also be chained indefinitely.

if (myNumber > 0) {
  console.log("myNumber is greater than 0");
} else if (myNumber < 0) {
  console.log("myNumber is less than 0");
} else {
  console.log("myNumber is 0");
}

// This would print "myNumber is greater than 0" if myNumber is greater than 0, "myNumber is less than 0" if myNumber is less than 0, and "myNumber is 0" if myNumber is 0.

// #endregion

// #region SWITCH STATEMENTS

// Switch statements are used to check multiple conditions of the same value.

switch (myString) {
  case "Hello, world!":
    console.log('myString is "Hello, world!"');
    break;
  default:
    console.log('myString is not "Hello, world!"');
    break;
}

// This would print "myString is "Hello, world!" if myString is "Hello, world!", and "myString is not "Hello, world!" if myString is not "Hello, world!".

// You must use break statements to break out of the switch statement, otherwise it will run the code on the next case.

// The default case is used to catch all other cases that is not caught by the other cases.

// #endregion

// #region LOOPS

// Loops are used to repeat a block of code multiple times.

// Here is an example of a while loop:

let i = 5;

while (i > 0) {
  console.log("i is greater than 0, while loop");
  i--;
}

// This would print "myNumber is greater than 0" over and over again, until i is less than 0. The ´í--´ expression is the same as ´i = i - 1´ or ´i -= 1`, decrementing the value of i by 1.

// While loops are used to repeat a block of code while a condition is true.

// Here is an example of a for loop:

const maxIterations = 5;

for (let i = 0; i < maxIterations; i++) {
  console.log("i is less than maxIterations, for loop");
}

// This would print "myNumber is greater than 0" myNumber times.

// The ´let i = 0` statement is used to declare a variable called i and set its value to 0.

// The ´i < myNumber` condition is used to check if the value of i is less than the value of myNumber. The loop will stop when this condition is false, this allows for any boolean expression to be used within it.

// The ´i++` expression is the same as ´i = i + 1` or ´i += 1`, incrementing the value of i by 1 for every iteration of the loop.

// #endregion

// #region COMMENTS

// Comments are used to add notes to your code.

// You can use comments to explain what your code does, and why it does it.

// You can also use comments to explain what your code is doing, and why it is doing it.

// To write a comment, you must precede the content with ´//` for a single line.

// To write a multiline comment, you must precede the content with ´/*` and ´*/` at the end.

// This is a comment.

/*
This is a multiline comment.

And it can span multiple lines.
*/

// #endregion

// #region ARROW FUNCTIONS

// Arrow functions are used to create functions.

// Here is an example of an arrow function:

const myArrowFunction = () => {
  console.log("myFunction is called");
};

// This would print "myFunction is called" when the function is called.

// Arrow functions can also have parameters.

const myArrowFunction2 = (myParameter: string) => {
  console.log(`myParameter is ${myParameter}`);
};

// This would print "myParameter is myParameter" when the function is called with the parameter "myParameter".

// Arrow functions are functions that use the ´=>` operator instead of the ´function` keyword. This allows you to write shorter and more concise code, like whenever you need to pass a function as a parameter to another function.

function myFunction2(myFunction: () => void) {
  if (myFunction) {
    myFunction();
  }
}

myFunction2(() => {
  console.log("myFunction is called");
});

// What we did here, is we passed an arrow function (an inline function) as a parameter to another function, which is called myFunction2.

// #endregion

// #region ARRAYS

// Arrays are used to store a list of values.

// To create an array, you must use square brackets `[]` and separate the values with a comma `,`.

const myArray2 = [1, 2, 3, 4, 5];

// This will create an array called myArray2 with the values 1, 2, 3, 4 and 5.

// Every array value is called an element.

// To access array elements, you must use square brackets and the index of the element you want to access.

console.log(myArray2[0]); // ...starting with 0 as the first element

// Arrays have a length, which is the number of elements in the array.

console.log(myArray2.length); // prints 5

// Arrays can hold any form of data, including other arrays.

const myArray3 = [
  [1, 2, 3],
  [4, 5, 6],
] as const; // do not mind the as const.

console.log(myArray3[0][0]); // prints 1

// And arrays can also hold functions.

const myArray4 = [
  () => {
    console.log("myArray4 is a function");
  },
  "other data",
] as const;

myArray4[0](); // prints "myArray4 is a function"

// Arrays have built-in functions that can be used to modify the array.

myArray2.push(6); // adds a new element to the end of the array

myArray2.pop(); // removes the last element of the array, this will return the removed element

myArray2.unshift(0); // adds a new element to the beginning of the array

myArray2.shift(); // removes the first element of the array

myArray2.sort(); // sorts the array, this will convert the array to a string and then sort it alphabetically per default. For numbers, using sort() without a compare function may give unexpected results.

myArray2.reverse(); // reverses the array

myArray2.splice(0, 2); // removes the first two elements of the array

myArray2.slice(0, 2); // returns a new array with the first two elements of the original array

myArray2.map((x) => x * 2); // returns a new array with the same elements as the original array, but with each element multiplied by 2

// The spread operator `...` can be used to copy an arrays contents into a new array.

const myArray5 = [-1, ...myArray2, 7]; // creates a new array with the same elements as the original array with an additional element at the end and at the beginning. This can be used with the array functions for even more advanced manipulation.

const myArray6 = [24, ...myArray5.map((x) => x * 2)]; // creates a new array with the same elements as the original array, but with each element multiplied by 2 and an additional element at the start.

// #endregion

// #region OBJECTS

// Objects are used to store a collection of key-value pairs. We briefly went over this in the section on data types.

// To create an object, you must use curly braces `{}`.

const myObject2 = {
  someData: 123,
  someOtherData: "Hello, world!",
};

// This will create an object called myObject2 with two key-value pairs: someData with the value 123, and someOtherData with the value "Hello, world!".

// To access object properties, you must use dot notation.

console.log(myObject2.someData); // prints 123

// And...

console.log(myObject2.someOtherData); // prints "Hello, world!"

// Objects can hold any form of data, including other objects.

const myObject3 = {
  someData: {
    someNestedData: 123,
  },
  someOtherData: "Hello, world!",
};

console.log(myObject3.someData.someNestedData); // prints 123

// And properties can also be functions.

const myObject4 = {
  someData: () => {
    console.log("someData is a function");
  },
  someOtherData: "Hello, world!",
};

myObject4.someData();

// This will print "someData is a function" to the console.

// To type objects, you can use the following syntax:

type MyObjectType = {
  someData: number;
  someOtherData: string;
};

interface MyInterfaceType {
  someData: number;
  someOtherData: string;
}

// And you can also use the types like so:

const myObject5: MyObjectType = {
  someData: 123,
  someOtherData: "Hello, world!",
};

const myObject6: MyInterfaceType = {
  someData: 123,
  someOtherData: "Hello, world!",
};

// #endregion

// #region CLASSES

// Classes are used to create custom data types.

// To create a class, you must use the `class` keyword.

class MyClass {
  someData: number;
  someOtherData: string;

  constructor(someData: number, someOtherData: string) {
    this.someData = someData;
    this.someOtherData = someOtherData;
  }
}

// It is customary to use PascalCase for class names.

// Classes might look similar to objects, but they are different. Classes are used to create custom data types that can have methods and properties.

// The properties of a class can be accessed using the dot notation, alike objects.

// The constructor is a special method that is called when a new instance of the class is created.

// To create a new instance of a class, you must use the `new` keyword.

const myInstance = new MyClass(123, "Hello, world!");

console.log(myInstance);

// This will print an object with the properties someData and someOtherData.

// Classes can also have methods (functions within the class).

class MyClass2 {
  someData: number;
  someOtherData: string;

  constructor(someData: number, someOtherData: string) {
    this.someData = someData;
    this.someOtherData = someOtherData;
  }

  someMethod() {
    console.log("someMethod is a method: " + this.someOtherData);
  }
}

const myInstance2 = new MyClass2(123, "Hello, world!");

myInstance2.someMethod();

// Within a class, the `this` keyword refers to the instance of the class itself, so ´this´ would refer to the instance of MyClass2 in this case.

// This will print "someMethod is a method: Hello, world!" to the console.

// You can nest classes within other classes.

class MyClass3 {
  someData: number;
  someOtherData: string;
  otherClass: MyClass2;

  constructor(someData: number, someOtherData: string) {
    this.someData = someData;
    this.someOtherData = someOtherData;
    this.otherClass = new MyClass2(123, "Hello, world!");
  }
}

// Properties can be private, which means they can only be accessed by the class's own methods.

class MyClass4 {
  private someData: number;
  someOtherData: string;

  constructor(someData: number, someOtherData: string) {
    this.someData = someData;
    this.someOtherData = someOtherData;
  }

  setSomeData(someData: number) {
    this.someData = someData;
  }
}

const myInstance4 = new MyClass4(123, "Hello, world!");

// Try uncommenting the following line:

// console.log(myInstance4.someData);

myInstance4.setSomeData(456);

// The data stored cannot be read outside of the class, only set by the helper method we expose.

// We can also use the `static` keyword to create static properties and methods.

class MyClass5 {
  static someStaticData: number = 123;

  static someStaticMethod() {
    console.log("someStaticMethod is a static method");
  }
}

console.log(MyClass5.someStaticData);

// Static properties and methods can be accessed without creating an instance of the class, they are inherent to the class itself, but not its instances.

MyClass5.someStaticMethod();

const myInstance5 = new MyClass5();

// Try uncommenting the following lines:

// console.log(myInstance5.someStaticData);
// console.log(MyClass5.someStaticData);

// See the difference?

class MyClass6 {
  protected someData: number;
  someOtherData: string;

  setSomeData(someData: number) {
    this.someData = someData;
  }

  constructor(someData: number, someOtherData: string) {
    this.someData = someData;
    this.someOtherData = someOtherData;
  }
}

// Classes can also be extended, which means they can inherit properties and methods from other classes.

// Try changing ´extends MyClass6´ to ´extends MyClass4`.

class MyClass7 extends MyClass6 {
  someOtherData2: string;

  constructor(someData: number, someOtherData: string, someOtherData2: string) {
    super(someData, someOtherData);
    this.someOtherData2 = someOtherData2;
  }

  getSomeData() {
    return this.someData;
  }
}

const myInstance7 = new MyClass7(123, "Hello, world!", "Hello, world!");

// The ´super´ keyword is used to call the constructor of the parent class.

// See the protected keyword in the MyClass6 class? It means that the property is only accessible within the class and its subclasses. When we change the class to extend ´MyClass4´ we will get an error, because the property is private in the parent class and it cannot be accessed from outside of the class.

// The ´return this.someData´ will throw an error because the property is private in the parent class and it cannot be accessed from outside of the class, using protected means that the property is accessible within the class and its subclasses too.

myInstance7.setSomeData(456);
console.log(myInstance7.someOtherData);
console.log(myInstance7.someOtherData2);

// In TypeScript, there are also abstract classes, which are classes that cannot be instantiated, but can be extended.

abstract class MyClass8 {
  abstract someData: number;
  abstract someOtherData: string;

  getSomeData() {
    // Because the property is abstract, TypeScript assumes that it will be implemented in the subclass and allows you to access it even if it isn't defined here.
    return this.someData;
  }
}

// Abstract classes cannot be instantiated, but they can be extended.

// Try uncommenting the following line:

// const myAbstractInstance = new MyClass8();

// Abstract classes can have abstract methods and properties, which must be implemented in the subclass.

class MyClass9 extends MyClass8 {
  someData: number;
  // Try commenting the following line:
  someOtherData: string;

  constructor(someData: number, someOtherData: string) {
    super();
    this.someData = someData;
    this.someOtherData = someOtherData;
  }
}

const myInstance9 = new MyClass9(123, "Hello, world!");

// All methods implemented by the abstract class still exist.
console.log(myInstance9.getSomeData());

// #endregion

// #region TRY CATCH

// Try catch statements are used to catch errors.

try {
  if (myString) {
    console.log("myString is truthy");
  } else {
    console.log("myString is falsy");
    throw new Error("myString is falsy");
  }
} catch (error) {
  console.log(error);
}

// The `throw` keyword is used to throw an error.

// Encase risky code in try catch statements to catch errors without crashing the program.

// #endregion

// #region PROMISES

// Promises are used to handle asynchronous operations.

// Here is an example of a promise:

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Hello, world!");
  }, 1000);
});

// We create the promise and pass a function to the constructor, this function is what will run asynchronously, in our case, we just used a setTimeout to simulate an operation that takes a long time to complete. Once the timeout is complete, we run the resolve function by the constructor, which resolves the promise with the value "Hello, world!".

// We can listen to the promise using the then method, which is called when the promise is resolved.

myPromise.then((value) => {
  console.log(value);
});

// Inside asynchronous functions and top-level code (code not within {curly braces}), we can use the `await` keyword to pause code execution until the promise resolves and returns a value.

const myValue = await myPromise;

// This will pause the code execution until the promise resolves and return the value "Hello, world!".

// #endregion

// #region MODULES

// Modules are used to separate code into separate files.

// To continue, please head to the module.ts file.

// Importing modules is done with the `import` keyword.

// Note that we have to use the .js file extension instead of the .ts file extension.

import * as module from "./module.js";

// The `*` is used to import all named exports from the module and the `as module` is used to give the module a name.

// We can then access module properties using the dot notation like so:

module.someFunction();

// This will print "someFunction is a function" to the console.

// Default exports are used to export the default export of a module.

// These can be imported as such:

import aDefaultExport from "./module.js";

// This will import the default export of the module and assign it to the variable `someData`.

// Note that the `import * as module from "./module.js"` import is not the same as the `import someData from "./module.js"` import. The latter only gets the default export while the former gets all named exports.

// #endregion

// #region DESTRUCTURING

// Destructuring is used to extract values from arrays and objects.

// Here is an example of destructuring an array:

const myArray7 = [1, 2, 3];

const [a, b, c] = myArray7;

// This will assign the values of the array to the variables `a`, `b`, and `c`.

// So `a` would become 1, `b` would become 2, and `c` would become 3.

// We don't need to destructure each element so we can just use:

const [d] = myArray7;

// This will assign the first element of the array to the variable `d`.

// or..

const [, , e] = myArray7;

// This will assign the third element of the array to the variable `e`.

// Destructuring objects works the same way.

const myObject7 = {
  someData: 123,
  someOtherData: "Hello, world!",
};

const { someData, someOtherData } = myObject7;

// This will assign the values of the object to the variables `someData` and `someOtherData`.

// You can also rename the variables when destructuring.

const { someData: myData, someOtherData: myOtherData } = myObject7;

// This will assign the values of the object to the variables `myData` and `myOtherData`.

// Destructuring can be used pretty much anywhere you need it to, like imports.

// Note that renaming stuff when destructuring imports requires the `as` keyword instead of the `:` keyword like the destructuring of normal objects.

// With destructuring in imports, you can selectively import named exports.

import {
  MyClass as MyClass10,
  someDataFromModule,
  someFunction,
} from "./module.js";

const myInstance10 = new MyClass10();

console.log(someDataFromModule);

someFunction();

// #endregion
