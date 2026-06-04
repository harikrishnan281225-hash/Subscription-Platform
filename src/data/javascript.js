export const javascriptContent = {
  1: {
    title: "Module 1: JavaScript Essentials & The V8 Engine",
    description: "JavaScript is a high-level, interpreted, and multi-paradigm language that serves as the engine of the interactive web.",
    sections: [
      { 
        heading: "The V8 Engine & JIT Compilation", 
        text: "Modern browsers use the V8 engine (developed by Google) to compile JavaScript into machine code just-in-time (JIT). This allows JS to run at near-native speeds by optimizing hot code paths during execution." 
      },
      { 
        heading: "Single-Threaded Nature", 
        text: "JavaScript is single-threaded, meaning it executes one command at a time. However, it handles concurrency using an non-blocking I/O model and an Event Loop, making it highly efficient for web applications." 
      },
      {
        heading: "EcmaScript Standards",
        text: "JavaScript follows the ECMAScript (ES) specification. Since ES6 (2015), the language has transformed from a simple scripting tool into a robust language capable of large-scale enterprise development."
      }
    ],
    code: "// Check engine environment\nconst environment = typeof window !== 'undefined' ? 'Browser' : 'Node.js';\nconsole.log(`Running in ${environment} mode.`);\n\n// Dynamic typing example\nlet data = 42;\ndata = \"Now I am a string\";"
  },
  2: {
    title: "Module 2: Variables, Constants & Block Scoping",
    description: "Master variable declaration and understand how JavaScript manages memory through scope.",
    sections: [
      { 
        heading: "The 'var' vs 'let' vs 'const' Debate", 
        text: "ES6 introduced 'let' and 'const' to provide block-scoping. Unlike 'var', which is function-scoped and prone to bugs, 'let' and 'const' exist only within the curly braces where they are defined." 
      },
      { 
        heading: "The Temporal Dead Zone (TDZ)", 
        text: "When using 'let' or 'const', variables cannot be accessed before their declaration line. This 'Dead Zone' prevents the hoisting bugs common in legacy JavaScript code." 
      },
      {
        heading: "Immutability with Const",
        text: "While 'const' prevents reassignment of the variable name, it does not make objects or arrays immutable. You can still modify the properties of a constant object."
      }
    ],
    code: "const settings = { theme: 'light' };\nsettings.theme = 'dark'; // This works!\n\nif (true) {\n    let localBlock = 'I am hidden';\n    var leakedVar = 'I am visible outside';\n}\n// console.log(localBlock); // ReferenceError"
  },
  3: {
    title: "Module 3: Advanced Types & Type Coercion",
    description: "Deep dive into JavaScript's dynamic type system and the pitfalls of implicit coercion.",
    sections: [
      { 
        heading: "Primitive vs. Reference Types", 
        text: "Primitives (String, Number, BigInt, Boolean, Null, Undefined, Symbol) are stored by value. Objects (Arrays, Functions, Objects) are stored by reference in the memory heap." 
      },
      { 
        heading: "The Danger of Truthy/Falsy", 
        text: "JavaScript values like 0, '', null, undefined, and NaN are considered 'falsy'. Understanding this is critical for writing clean conditional statements without explicit comparisons." 
      },
      {
        heading: "Strict vs. Abstract Equality",
        text: "The '==' operator performs type coercion (e.g., '5' == 5 is true), which leads to silent bugs. Always use '===' to ensure both type and value match perfectly."
      }
    ],
    code: "// Type Coercion Pitfalls\nconsole.log(false == 0);  // true\nconsole.log(false === 0); // false\n\nconst user = null;\nif (!user) {\n    console.log(\"This block runs because null is falsy\");\n}"
  },
  4: {
    title: "Module 4: Arrow Functions & Lexical 'this'",
    description: "Modern function syntax and the fundamental shift in how 'this' is handled in JavaScript.",
    sections: [
      { 
        heading: "Syntactic Sugar & Conciseness", 
        text: "Arrow functions provide a shorter syntax for writing function expressions. If the function body has only one expression, the braces and 'return' keyword can be omitted." 
      },
      { 
        heading: "Lexical Scoping of 'this'", 
        text: "Unlike regular functions, arrow functions do not have their own 'this' context. They inherit 'this' from the enclosing lexical scope, solving many issues in event handlers." 
      },
      {
        heading: "Arguments Binding",
        text: "Arrow functions do not have their own 'arguments' object. To access variable arguments, modern developers use the rest parameter syntax (...args)."
      }
    ],
    code: "const multiply = (a, b) => a * b;\n\nconst timer = {\n    seconds: 0,\n    start() {\n        setInterval(() => {\n            this.seconds++; // 'this' refers to the timer object\n            console.log(this.seconds);\n        }, 1000);\n    }\n};"
  },
  5: {
    title: "Module 5: Declarative Array Methods",
    description: "Moving beyond 'for' loops to use powerful, immutable array transformations.",
    sections: [
      { 
        heading: "The Map-Filter-Reduce Trinity", 
        text: ".map() creates a new array by transforming elements, .filter() creates a subset based on a condition, and .reduce() boils an array down to a single value." 
      },
      { 
        heading: "The Spread & Rest Operators", 
        text: "The '...' syntax allows you to expand arrays into individual elements (spread) or gather elements into a new array (rest), enabling immutable state updates." 
      },
      {
        heading: "Finding and Testing",
        text: "Methods like .find() and .includes() provide highly readable alternatives to manual loops when searching for specific data within complex datasets."
      }
    ],
    code: "const items = [{id: 1, price: 10}, {id: 2, price: 20}];\n\nconst total = items\n    .filter(item => item.price > 15)\n    .map(item => item.price)\n    .reduce((acc, curr) => acc + curr, 0);\n\nconst newItems = [...items, {id: 3, price: 30}];"
  },
  6: {
    title: "Module 6: Object Patterns & Destructuring",
    description: "Efficiently extract and manipulate data from complex object structures.",
    sections: [
      { 
        heading: "Destructuring Assignment", 
        text: "This syntax allows you to 'unpack' values from arrays or properties from objects into distinct variables, making function parameters much cleaner." 
      },
      { 
        heading: "Property Shorthand", 
        text: "In modern JS, if the variable name matches the object key, you can simply write { name } instead of { name: name }. This significantly reduces boilerplate code." 
      },
      {
        heading: "Optional Chaining",
        text: "The '?.' operator allows you to read properties deep within an object without having to manually check if each parent level exists, preventing 'cannot read property of undefined' errors."
      }
    ],
    code: "const config = { db: { host: 'localhost' }, port: 8080 };\n\n// Destructuring with defaults\nconst { port, version = '1.0' } = config;\n\n// Optional chaining\nconst host = config?.db?.host;\nconsole.log(`Running on ${host}:${port}`);"
  },
  7: {
    title: "Module 7: The Document Object Model (DOM)",
    description: "The bridge between JavaScript and HTML that enables dynamic user interfaces.",
    sections: [
      { 
        heading: "Traversing the DOM Tree", 
        text: "The DOM is a tree structure where every HTML element is a node. JavaScript can navigate up to parents, down to children, or sideways to siblings using properties like .parentNode." 
      },
      { 
        heading: "Event Delegation", 
        text: "Instead of adding listeners to every single button, you can add one listener to a parent element. This is more memory-efficient and works for elements added dynamically." 
      },
      {
        heading: "Reflows and Repaints",
        text: "Modifying the DOM is expensive. High-performance apps minimize layout 'reflows' by batching updates or using DocumentFragments before injecting into the live page."
      }
    ],
    code: "// Efficient event delegation\ndocument.querySelector('#parent').addEventListener('click', (e) => {\n    if (e.target.matches('.child-btn')) {\n        console.log('Child button clicked:', e.target.textContent);\n    }\n});\n\nconst el = document.createElement('div');\nel.classList.add('active');"
  },
  8: {
    title: "Module 8: Asynchronous Programming & Promises",
    description: "Manage long-running operations like API calls without freezing the user interface.",
    sections: [
      { 
        heading: "The Callback Hell Problem", 
        text: "Before Promises, developers used nested callbacks for async tasks, leading to unreadable 'pyramid' code. Promises provide a cleaner way to handle eventual success or failure." 
      },
      { 
        heading: "Promise States", 
        text: "A Promise is always in one of three states: Pending (running), Fulfilled (success), or Rejected (failed). Once settled, its state cannot change." 
      },
      {
        heading: "Promise Concurrency",
        text: "Methods like Promise.all() allow you to run multiple asynchronous operations in parallel and wait for all of them to finish, greatly improving speed."
      }
    ],
    code: "const fetchUser = (id) => {\n    return new Promise((resolve, reject) => {\n        if (id < 1) reject('Invalid ID');\n        setTimeout(() => resolve({ id, name: 'Alex' }), 1000);\n    });\n};\n\nfetchUser(1)\n    .then(user => console.log(user))\n    .catch(err => console.error(err));"
  },
  9: {
    title: "Module 9: Async/Await & Modern Data Fetching",
    description: "The gold standard for handling asynchronous logic in professional JavaScript environments.",
    sections: [
      { 
        heading: "Syntactic Sugar Over Promises", 
        text: "Async/Await doesn't change how JS works under the hood; it simply provides a synchronous-looking wrapper around Promises, making code easier to read and debug." 
      },
      { 
        heading: "Error Handling with Try/Catch", 
        text: "Unlike .then().catch(), async/await allows you to use standard try/catch blocks, bringing asynchronous error handling in line with traditional logic." 
      },
      {
        heading: "The Fetch API",
        text: "Modern browsers provide the Fetch API for network requests. It returns a promise that resolves into a Response object, which then must be parsed (usually as JSON)."
      }
    ],
    code: "async function loadDashboard() {\n    try {\n        const res = await fetch('https://api.example.com/data');\n        if (!res.ok) throw new Error('Network failed');\n        const data = await res.json();\n        return data;\n    } catch (error) {\n        console.log(\"Error loading:\", error);\n    }\n}"
  },
  10: {
    title: "Module 10: OOP & ES6 Class Patterns",
    description: "Implementation of object-oriented concepts using the modern class syntax.",
    sections: [
      { 
        heading: "Syntactic Sugar for Prototypes", 
        text: "JavaScript remains a prototypal language. The 'class' keyword is just a cleaner way to write prototype-based inheritance that developers from Java/C++ find familiar." 
      },
      { 
        heading: "Inheritance & Super", 
        text: "Using 'extends', a child class can inherit all methods from a parent. The 'super()' call is used to trigger the parent's constructor and access its properties." 
      },
      {
        heading: "Private Fields",
        text: "Modern JS supports private class members using the '#' prefix. These variables cannot be accessed or modified from outside the class instance, ensuring true encapsulation."
      }
    ],
    code: "class Employee {\n    #salary = 50000; // Private field\n    constructor(name) { this.name = name; }\n    getDetails() { return `${this.name} earns ${this.#salary}`; }\n}\n\nclass Manager extends Employee {\n    constructor(name, team) {\n        super(name);\n        this.team = team;\n    }\n}"
  },
  11: {
    title: "Module 11: Modular Architecture (ESM)",
    description: "Building scalable applications by splitting code into reusable, independent modules.",
    sections: [
      { 
        heading: "Export Strategies", 
        text: "Named exports allow you to export multiple items per file, while default exports are used for the primary 'thing' a file provides (like a Component or Class)." 
      },
      { 
        heading: "Encapsulation through Modules", 
        text: "Variables defined in a module are not added to the global scope. They are private to that file unless explicitly exported, preventing naming collisions." 
      },
      {
        heading: "Dynamic Imports",
        text: "JavaScript now supports 'import()' as a function, allowing you to load code only when it's needed (code-splitting), which drastically reduces initial page load times."
      }
    ],
    code: "// mathUtils.js\nexport const add = (a, b) => a + b;\nexport default class Calculator { }\n\n// main.js\nimport Calculator, { add } from './mathUtils.js';\n// Dynamic import\n// import('./analytics.js').then(mod => mod.start());"
  },
  12: {
    title: "Module 12: Advanced Error Handling & Debugging",
    description: "Beyond console.log—building resilient applications that fail gracefully.",
    sections: [
      { 
        heading: "The Error Object", 
        text: "JavaScript provides a built-in Error class. You can extend it to create custom errors like 'DatabaseError' or 'ValidationError' to provide more context during debugging." 
      },
      { 
        heading: "Stack Traces", 
        text: "When an error is thrown, JavaScript generates a stack trace showing exactly which functions were called to reach the point of failure." 
      },
      {
        heading: "Finally: The Cleanup Block",
        text: "The 'finally' block executes regardless of whether an error occurred. It is the perfect place to close database connections or hide 'loading' spinners."
      }
    ],
    code: "function processData(data) {\n    if (!data) throw new Error(\"No data provided\");\n}\n\ntry {\n    processData(null);\n} catch (e) {\n    console.error(\"Caught:\", e.message);\n} finally {\n    console.log(\"Cleanup complete.\");\n}"
  },
  13: {
    title: "Module 13: Browser Storage & Persistence",
    description: "Manage client-side data using LocalStorage, SessionStorage, and Cookies.",
    sections: [
      { 
        heading: "LocalStorage vs. SessionStorage", 
        text: "LocalStorage persists even after the browser is closed. SessionStorage is wiped as soon as the tab is closed. Both have a limit of roughly 5MB per domain." 
      },
      { 
        heading: "JSON Serialization", 
        text: "Web storage only stores strings. To save objects or arrays, you must use JSON.stringify() when saving and JSON.parse() when retrieving." 
      },
      {
        heading: "Security with Cookies",
        text: "Cookies are used for authentication and are sent with every HTTP request. Using the 'HttpOnly' flag prevents JavaScript from accessing them, protecting against XSS attacks."
      }
    ],
    code: "const userState = { id: 1, loggedIn: true };\n\n// Saving complex data\nlocalStorage.setItem('user', JSON.stringify(userState));\n\n// Retrieving\nconst savedUser = JSON.parse(localStorage.getItem('user'));\nconsole.log(savedUser?.loggedIn);"
  },
  14: {
    title: "Module 14: The Event Loop & Concurrency",
    description: "Understanding how JavaScript executes code and manages the task queue.",
    sections: [
      { 
        heading: "The Call Stack", 
        text: "The stack follows LIFO (Last In, First Out). When you call a function, it's pushed onto the stack. When it finishes, it's popped off." 
      },
      { 
        heading: "Microtasks vs. Macrotasks", 
        text: "Promises and MutationObservers go into the Microtask Queue, which has higher priority than the Macrotask Queue (setTimeout, setInterval). This affects the order of execution." 
      },
      {
        heading: "Hoisting Mechanics",
        text: "JavaScript engines move function declarations to the top of the scope during the creation phase, allowing them to be called before they appear in the code."
      }
    ],
    code: "console.log('Start');\n\nsetTimeout(() => console.log('Timeout (Macrotask)'), 0);\n\nPromise.resolve().then(() => console.log('Promise (Microtask)'));\n\nconsole.log('End');\n// Output: Start -> End -> Promise -> Timeout"
  },
  15: {
    title: "Module 15: Functional Programming Paradigms",
    description: "Write cleaner, more predictable code by treating computation as the evaluation of functions.",
    sections: [
      { 
        heading: "Pure Functions & Side Effects", 
        text: "A pure function always returns the same output for the same input and has no side effects (doesn't modify global variables). This makes testing incredibly easy." 
      },
      { 
        heading: "Higher-Order Functions", 
        text: "These are functions that take other functions as arguments or return them. They are the foundation of modern frameworks like React and libraries like Lodash." 
      },
      {
        heading: "Function Composition",
        text: "By combining small, single-purpose functions together, you can build complex logic that remains readable and maintainable."
      }
    ],
    code: "// High-order function for logging\nconst withLogging = (fn) => (...args) => {\n    console.log(`Calling with: ${args}`);\n    return fn(...args);\n};\n\nconst add = (a, b) => a + b;\nconst loggedAdd = withLogging(add);\nconsole.log(loggedAdd(5, 10));"
  }
};