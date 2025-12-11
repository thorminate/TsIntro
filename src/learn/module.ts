// We can export modules with the `export` keyword.

export const someDataFromModule = "Hello, world!";

export function someFunction() {
  console.log("someFunction is a function");
}

export class MyClass {
  someData = "Hello, world!";

  someMethod() {
    console.log("someMethod is a method: " + this.someData);
  }
}

export default MyClass;

// There are also default exports, which are used to export the default export of a module. These are imported quite differently from named exports.

// Head back to the `examples.ts` file for more.
