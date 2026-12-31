# 2C_AIML26 — Web Development & JavaScript Syllabus

A structured JavaScript learning repository covering fundamentals, modern ES6+ features, async programming, interactive DOM mini-projects, Node.js/Express utilities, data structures & algorithms, design patterns, and automated unit tests using Node's built-in test runner.

## Existing Classwork Examples
- `app.js` — Express REST API for employees (`GET`, `POST`, `PUT`, `DELETE`)
- `ecomproduct.js` — ES6 classes & inheritance (`Product`, `Electronics`)
- `bankmanagementsystem.html` — Bank account class demo in the browser
- `array.html`, `arrowfunciton.html`, `function.html`, `object.html`, `string.html`, `stringtemplate.html`
- `registrationform.html`, `student.html`, `voteeligibility.html`, `voteconfirmation.html`
- `index.js` — Basic function example

## Structured Syllabus Modules
| Directory | Topics Covered |
| --- | --- |
| `01-fundamentals/` | Variables, data types, coercion, operators, conditionals, switch, loops, truthy/falsy, nullish & optional chaining |
| `02-functions/` | Declarations, expressions, arrow functions, defaults/rest, scope, hoisting, closures, HOF, callbacks, recursion, currying, memoization, IIFE |
| `03-strings-and-numbers/` | String methods, template literals, regex basics & validators, Math, formatting, BigInt, Date, text algorithms, slugify/truncate |
| `04-arrays-and-objects/` | map/filter/reduce, find/some/every/flat, immutable sort, destructuring, spread/rest, object methods, deepClone, Map/Set, Symbols, descriptors, group/index |
| `05-oop-and-prototypes/` | Prototypes, constructor functions, ES6 classes, private fields, static factories, polymorphism, mixins, call/apply/bind, `this`, EventEmitter |
| `06-error-handling/` | try/catch/finally, custom errors, input validators, assertions, safe JSON, Result pattern |
| `07-async-javascript/` | Event loop, callbacks & promisify, Promises, combinators, async/await, retry backoff, timeout, concurrency limiter, debounce/throttle, AbortSignal |
| `08-dom-projects/` | 14 standalone HTML/CSS/JS interactive browser apps (zero build step) |
| `09-node-and-express/` | Core Node modules (`path`, `fs/promises`, `events`, `http`, URL, streams, env) + modular Employee API & Express middleware |
| `10-dsa/` | Stack, Queue, LinkedList, BST, HashMap, Graph, Binary Search, sorting, two pointers, frequency counter, balanced brackets, LRU Cache |
| `11-design-patterns/` | Singleton, Factory, Observer, Strategy, Decorator, Module, Builder, Proxy validation |
| `12-tests/` | 13 unit test suites using `node:test` and `node:assert/strict` |

## Running Tests & Examples
Requires Node.js >= 18 (zero external npm packages needed for the test suite).

```bash
# Run all unit tests
npm test

# Run any individual JS module directly
node 01-fundamentals/01-variables.js
node 07-async-javascript/01-event-loop.js
```

Open any file in `08-dom-projects/` directly in your browser to try the interactive DOM projects.
