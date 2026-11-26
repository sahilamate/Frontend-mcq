export const part1 = [
  {
    id: 'JS-001',
    subject: 'JavaScript',
    topic: 'Variables',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which keyword should you use to declare a variable whose value should not be reassigned?',
    options: ['var', 'let', 'const', 'static'],
    correctAnswer: 2,
    explanation: '`const` creates a block-scoped variable that cannot be reassigned after it is initialized.',
    optionExplanations: [
      '`var` allows reassignment and is function-scoped.',
      '`let` allows reassignment and is block-scoped.',
      'Correct: `const` prevents reassignment of the variable binding.',
      '`static` is used for class methods or properties, not variable declarations.'
    ]
  },
  {
    id: 'JS-002',
    subject: 'JavaScript',
    topic: 'Data Types',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is the output of the following code?',
    code: `console.log(typeof null);`,
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correctAnswer: 2,
    explanation: 'In JavaScript, `typeof null` returns `"object"`. This is a well-known historical bug in the language.',
    optionExplanations: [
      '`typeof` never returns `"null"` for any value.',
      '`typeof undefined` returns `"undefined"`, not `typeof null`.',
      'Correct: `typeof null` evaluates to `"object"` due to a legacy JS quirk.',
      '`null` is not a boolean value.'
    ]
  },
  {
    id: 'JS-003',
    subject: 'JavaScript',
    topic: 'Type Conversion',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does this expression evaluate to?',
    code: `console.log("5" + 3);`,
    options: ['8', '"53"', 'NaN', '"8"'],
    correctAnswer: 1,
    explanation: 'When the `+` operator is used with a string and a number, JavaScript converts the number to a string and concatenates them.',
    optionExplanations: [
      'Numeric addition only happens when neither operand is a string.',
      'Correct: `"5" + 3` becomes `"5" + "3"`, which is `"53"`.',
      '`NaN` occurs in invalid arithmetic, not string concatenation.',
      'It concatenates characters rather than adding numbers as strings.'
    ]
  },
  {
    id: 'JS-004',
    subject: 'JavaScript',
    topic: 'Operators',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'What is the main difference between `==` and `===` in JavaScript?',
    options: [
      '`==` compares both value and type, while `===` compares only value',
      '`===` compares both value and type without type coercion, while `==` allows type coercion',
      '`===` only works on numbers and strings',
      'There is no difference between `==` and `===`'
    ],
    correctAnswer: 1,
    explanation: 'Strict equality (`===`) checks both value and data type without converting types, whereas loose equality (`==`) performs type coercion before comparing.',
    optionExplanations: [
      'This reverses the behavior of the two operators.',
      'Correct: `===` is strict equality (no coercion) and `==` is loose equality (with coercion).',
      '`===` works on all JavaScript data types.',
      'They behave differently when comparing values of different types.'
    ]
  },
  {
    id: 'JS-005',
    subject: 'JavaScript',
    topic: 'Conditional Statements',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What will be logged when `score` is `0` in this `if...else` block?',
    code: `let score = 0;
if (score) {
  console.log("Passed");
} else {
  console.log("Try again");
}`,
    options: ['"Passed"', '"Try again"', 'undefined', 'Throws a TypeError'],
    correctAnswer: 1,
    explanation: '`0` is a falsy value in JavaScript, so the `if` condition evaluates to `false` and the `else` block runs.',
    optionExplanations: [
      '`0` is falsy, so the `if` branch is skipped.',
      'Correct: `0` converts to `false` in a boolean context, executing the `else` block.',
      'The `else` block explicitly logs `"Try again"`.',
      'Using a number inside an `if` condition is valid JavaScript.'
    ]
  },
  {
    id: 'JS-006',
    subject: 'JavaScript',
    topic: 'Loops',
    difficulty: 'Easy',
    type: 'Conceptual',
    question: 'Which loop is guaranteed to execute its body at least once, even if the condition is initially false?',
    options: ['for', 'while', 'do...while', 'for...of'],
    correctAnswer: 2,
    explanation: 'A `do...while` loop runs the code block first and checks the condition afterward, guaranteeing at least one execution.',
    optionExplanations: [
      '`for` checks the condition before the first iteration.',
      '`while` checks the condition before entering the loop body.',
      'Correct: `do...while` evaluates the condition after running the body once.',
      '`for...of` does not run at all if the iterable is empty.'
    ]
  },
  {
    id: 'JS-007',
    subject: 'JavaScript',
    topic: 'Functions',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What does the following function call return?',
    code: `function greet(name = "Guest") {
  return "Hello, " + name;
}
console.log(greet());`,
    options: ['"Hello, undefined"', '"Hello, Guest"', '"Hello, "', 'ReferenceError'],
    correctAnswer: 1,
    explanation: 'Default parameters are used when no argument is passed or when `undefined` is passed.',
    optionExplanations: [
      'Because a default value `"Guest"` is provided, `name` does not become `undefined`.',
      'Correct: Calling `greet()` without arguments uses the default value `"Guest"`.',
      'The default value `"Guest"` is appended, not an empty string.',
      'No error is thrown; default parameters are standard ES6 syntax.'
    ]
  },
  {
    id: 'JS-008',
    subject: 'JavaScript',
    topic: 'Arrow Functions',
    difficulty: 'Easy',
    type: 'Code Output',
    question: 'What is the output of this arrow function?',
    code: `const double = n => n * 2;
console.log(double(7));`,
    options: ['undefined', '14', '7', 'SyntaxError'],
    correctAnswer: 1,
    explanation: 'An arrow function without curly braces has an implicit return, so `n * 2` is returned automatically.',
    optionExplanations: [
      'Implicit return returns `14`, not `undefined`.',
      'Correct: `double(7)` implicitly returns `7 * 2`, which is `14`.',
      'The parameter is multiplied by `2`.',
      'Single-parameter arrow functions do not require parentheses or curly braces.'
    ]
  },
  {
    id: 'JS-009',
    subject: 'JavaScript',
    topic: 'Variables',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does the following code throw an error?',
    code: `const user = { name: "Asha" };
user = { name: "Rohan" };`,
    options: [
      'Objects cannot be modified in JavaScript',
      'You cannot reassign a `const` variable to a new object',
      '`user.name` must be declared with `let`',
      'Object literals require the `new` keyword'
    ],
    correctAnswer: 1,
    explanation: '`const` prevents reassigning the variable reference itself, though properties inside the object can still be mutated.',
    optionExplanations: [
      'Object properties can be modified (e.g., `user.name = "Rohan"` works).',
      'Correct: Reassigning `user` to a brand-new object violates `const`.',
      'Properties inside an object are not declared with `let`.',
      'Object literal syntax `{}` is valid without `new`.'
    ]
  },
  {
    id: 'JS-010',
    subject: 'JavaScript',
    topic: 'Data Types',
    difficulty: 'Medium',
    type: 'Tricky',
    question: 'Which of the following checks reliably whether a value `x` is `NaN` without coercing strings?',
    options: ['x == NaN', 'x === NaN', 'Number.isNaN(x)', 'isNaN(x)'],
    correctAnswer: 2,
    explanation: '`Number.isNaN(x)` returns `true` only if `x` is of type number and equals `NaN`. Global `isNaN("hello")` coerces `"hello"` to `NaN` and returns `true`.',
    optionExplanations: [
      '`NaN` is never equal to anything, including itself.',
      '`NaN === NaN` is always `false`.',
      'Correct: `Number.isNaN()` checks strictly for the numeric `NaN` value.',
      'Global `isNaN()` converts non-numbers first, so `isNaN("abc")` is `true`.'
    ]
  },
  {
    id: 'JS-011',
    subject: 'JavaScript',
    topic: 'Type Conversion',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does the following code print?',
    code: `console.log("10" - 4 + "2");`,
    options: ['"1042"', '62', '"62"', 'NaN'],
    correctAnswer: 2,
    explanation: '`-` converts `"10"` to the number `10`, giving `10 - 4 = 6`. Then `6 + "2"` converts `6` to `"6"` and concatenates `"2"`, resulting in `"62"`.',
    optionExplanations: [
      'The `-` operator triggers numeric subtraction first, not string concatenation.',
      'The final `+ "2"` produces a string `"62"`, not the number `62`.',
      'Correct: `("10" - 4)` is `6`, and `6 + "2"` is `"62"`.',
      'Both `"10"` and `"2"` are valid numeric strings, so no `NaN` is produced.'
    ]
  },
  {
    id: 'JS-012',
    subject: 'JavaScript',
    topic: 'Operators',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What is the value of `result` after running this code?',
    code: `const count = 0;
const result = count ?? 10;
console.log(result);`,
    options: ['10', '0', 'undefined', 'null'],
    correctAnswer: 1,
    explanation: 'The nullish coalescing operator (`??`) only falls back to the right-hand side when the left-hand side is `null` or `undefined`. Since `0` is neither, `result` is `0`.',
    optionExplanations: [
      '`||` would return `10`, but `??` does not treat `0` as nullish.',
      'Correct: `0` is not `null` or `undefined`, so `??` returns `0`.',
      'Neither operand is `undefined`.',
      'Neither operand is `null`.'
    ]
  },
  {
    id: 'JS-013',
    subject: 'JavaScript',
    topic: 'Conditional Statements',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'What is the bug in this `switch` statement?',
    code: `const day = 1;
switch (day) {
  case 1:
    console.log("Monday");
  case 2:
    console.log("Tuesday");
    break;
}`,
    options: [
      '`switch` cannot accept numbers',
      'Missing `break` after `case 1` causes fall-through to `case 2`',
      '`case 1` must be written as `case "1"`',
      'A `default` case is mandatory in JavaScript'
    ],
    correctAnswer: 1,
    explanation: 'Without a `break` (or `return`) at the end of `case 1`, execution falls through into `case 2` and logs both `"Monday"` and `"Tuesday"`.',
    optionExplanations: [
      '`switch` works with numbers, strings, and other expressions.',
      'Correct: Omitting `break` causes `case 2` to execute right after `case 1`.',
      '`switch` uses strict equality (`===`), so `1` matches `case 1`.',
      '`default` is optional in a `switch` statement.'
    ]
  },
  {
    id: 'JS-014',
    subject: 'JavaScript',
    topic: 'Loops',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What does this loop output?',
    code: `for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}`,
    options: ['0, 1, 2, 3', '0, 1, 3', '0, 1, 3, 4', '0, 1'],
    correctAnswer: 1,
    explanation: '`continue` skips the rest of the iteration when `i === 2`, and `break` exits the loop completely when `i === 4`.',
    optionExplanations: [
      '`2` is skipped because of `continue`.',
      'Correct: `0`, `1`, and `3` are logged; `2` is skipped and `4` stops the loop.',
      '`4` is never logged because `break` runs before `console.log(i)`.',
      'The loop continues to `i = 3` after skipping `i = 2`.'
    ]
  },
  {
    id: 'JS-015',
    subject: 'JavaScript',
    topic: 'Functions',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'What is a key difference between a function declaration and a function expression?',
    options: [
      'Function declarations cannot take parameters',
      'Function declarations are hoisted with their body, while function expressions are not callable before assignment',
      'Function expressions cannot return values',
      'Function declarations can only be called once'
    ],
    correctAnswer: 1,
    explanation: 'Function declarations (`function foo() {}`) are hoisted completely so you can call them before their definition in code. Function expressions (`const foo = function() {}`) are not initialized until that line executes.',
    optionExplanations: [
      'Both function declarations and expressions accept parameters.',
      'Correct: Declarations are hoisted with their implementation; expressions follow variable hoisting rules.',
      'Both can return any value.',
      'Functions can be called as many times as needed.'
    ]
  },
  {
    id: 'JS-016',
    subject: 'JavaScript',
    topic: 'Arrow Functions',
    difficulty: 'Medium',
    type: 'Debugging',
    question: 'Why does this arrow function return `undefined` instead of an object?',
    code: `const makeUser = name => { name: name };
console.log(makeUser("Mira"));`,
    options: [
      'Arrow functions cannot return objects',
      'The curly braces `{}` are parsed as a function block, not an object literal',
      '`name` is a reserved keyword in arrow functions',
      'You must use `let` instead of `const`'
    ],
    correctAnswer: 1,
    explanation: 'In an arrow function, `{}` starts a function body. Inside it, `name:` is treated as a label. Wrap the object literal in parentheses `({ name })` to return it implicitly.',
    optionExplanations: [
      'Arrow functions can return objects if wrapped in parentheses `({ ... })` or with an explicit `return`.',
      'Correct: `{}` is interpreted as a block body, so nothing is returned.',
      '`name` is a valid parameter and property name.',
      '`const` has nothing to do with the return value here.'
    ]
  },
  {
    id: 'JS-017',
    subject: 'JavaScript',
    topic: 'Operators',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What values of `a` and `b` are logged with postfix increment?',
    code: `let a = 3;
let b = a++;
console.log(a, b);`,
    options: ['3 3', '4 4', '4 3', '3 4'],
    correctAnswer: 2,
    explanation: 'The postfix increment (`a++`) returns the current value of `a` (`3`) to `b` first, and then increments `a` to `4`.',
    optionExplanations: [
      '`a` is incremented to `4` after the expression.',
      'Prefix `++a` would assign `4` to `b`, not postfix `a++`.',
      'Correct: `b` receives `3` and `a` becomes `4`.',
      '`a` is the variable that gets incremented, not `b`.'
    ]
  },
  {
    id: 'JS-018',
    subject: 'JavaScript',
    topic: 'Loops',
    difficulty: 'Medium',
    type: 'Interview-based',
    question: 'When should you prefer `for...of` over `for...in`?',
    options: [
      'When iterating over the values of an array or iterable',
      'When iterating over the enumerable keys of a plain object',
      'When you need to mutate object keys directly',
      '`for...of` and `for...in` are identical for arrays and objects'
    ],
    correctAnswer: 0,
    explanation: '`for...of` iterates over iterable values (like array elements, strings, Maps, Sets), while `for...in` iterates over enumerable property keys (including inherited ones).',
    optionExplanations: [
      'Correct: `for...of` cleanly gives each element value of an iterable.',
      'Plain objects are not iterable by default, so `for...in` or `Object.keys()` is used for object keys.',
      '`for...of` does not iterate over plain object keys.',
      'They iterate over different things: values vs. property keys.'
    ]
  },
  {
    id: 'JS-019',
    subject: 'JavaScript',
    topic: 'Type Conversion',
    difficulty: 'Medium',
    type: 'Tricky',
    question: 'What does `Boolean("false")` evaluate to?',
    options: ['false', 'true', 'undefined', 'NaN'],
    correctAnswer: 1,
    explanation: 'Any non-empty string in JavaScript—even `"false"` or `"0"`—is truthy. Only the empty string `""` is falsy.',
    optionExplanations: [
      'Strings are not parsed as boolean keywords by `Boolean()`.',
      'Correct: `"false"` is a non-empty string, so `Boolean("false")` is `true`.',
      '`Boolean()` always returns `true` or `false`.',
      '`Boolean()` never returns `NaN`.'
    ]
  },
  {
    id: 'JS-020',
    subject: 'JavaScript',
    topic: 'Data Types',
    difficulty: 'Medium',
    type: 'Conceptual',
    question: 'Which statement accurately describes primitive values vs. reference values in JavaScript?',
    options: [
      'Primitives are stored and copied by value; objects and arrays are copied by reference',
      'Primitives are mutable, while objects are immutable',
      'Arrays are primitives in JavaScript',
      'Strings are copied by reference because they have length'
    ],
    correctAnswer: 0,
    explanation: 'Primitive types (number, string, boolean, undefined, null, symbol, bigint) are immutable and copied by value. Objects, arrays, and functions are copied by reference.',
    optionExplanations: [
      'Correct: Assigning a primitive copies the value; assigning an object copies the reference.',
      'It is the opposite: primitives are immutable, while objects are mutable by default.',
      'Arrays are a special kind of object, not primitives.',
      'Strings are primitives in JavaScript and are immutable.'
    ]
  },
  {
    id: 'JS-021',
    subject: 'JavaScript',
    topic: 'Conditional Statements',
    difficulty: 'Medium',
    type: 'Code Output',
    question: 'What will be logged by this short-circuit expression?',
    code: `const isLoggedIn = true;
isLoggedIn && console.log("Welcome!");`,
    options: ['true', '"Welcome!"', 'undefined', 'Nothing is logged'],
    correctAnswer: 1,
    explanation: 'With `&&`, if the left operand is truthy, JavaScript evaluates and returns the right operand, which calls `console.log("Welcome!")`.',
    optionExplanations: [
      'The `&&` expression evaluates the right side, logging `"Welcome!"`.',
      'Correct: Since `isLoggedIn` is `true`, `console.log("Welcome!")` executes.',
      'The return value of `console.log` is `undefined`, but `"Welcome!"` is printed to the console.',
      'Because `isLoggedIn` is truthy, the right side runs.'
    ]
  },
  {
    id: 'JS-022',
    subject: 'JavaScript',
    topic: 'Variables',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the output of this `var` loop with `setTimeout`?',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
    options: ['0, 1, 2', '3, 3, 3', '0, 0, 0', 'undefined, undefined, undefined'],
    correctAnswer: 1,
    explanation: '`var` is function/global-scoped, not block-scoped. All three callbacks share the same `i`, which is `3` by the time the `setTimeout` callbacks run.',
    optionExplanations: [
      'Using `let` instead of `var` would print `0, 1, 2`.',
      'Correct: The loop finishes with `i === 3` before any timeout callback executes.',
      '`i` is incremented to `3` when the loop ends.',
      '`i` is defined in the outer scope as `3`.'
    ]
  },
  {
    id: 'JS-023',
    subject: 'JavaScript',
    topic: 'Type Conversion',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What does `[] == ![]` evaluate to in JavaScript?',
    options: ['true', 'false', 'TypeError', 'NaN'],
    correctAnswer: 0,
    explanation: '`![]` becomes `false` (since an array is truthy). Then `[] == false` coerces both sides to numbers: `[]` -> `""` -> `0`, and `false` -> `0`. `0 == 0` is `true`.',
    optionExplanations: [
      'Correct: Loose equality coerces both `[]` and `![]` (`false`) to `0`, making `0 == 0` true.',
      '`[] === ![]` would be `false`, but `==` performs type coercion.',
      'No error is thrown during abstract equality comparison.',
      'Comparison operators always return a boolean.'
    ]
  },
  {
    id: 'JS-024',
    subject: 'JavaScript',
    topic: 'Operators',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What is the output of the following expression?',
    code: `console.log(1 < 2 < 3);
console.log(3 > 2 > 1);`,
    options: ['true, true', 'true, false', 'false, true', 'false, false'],
    correctAnswer: 1,
    explanation: 'Relational operators evaluate left-to-right. `1 < 2` is `true`, and `true < 3` becomes `1 < 3` (`true`). `3 > 2` is `true`, and `true > 1` becomes `1 > 1` (`false`).',
    optionExplanations: [
      'JavaScript does not support chained math comparisons like Python.',
      'Correct: `true < 3` (`1 < 3`) is `true`, while `true > 1` (`1 > 1`) is `false`.',
      'The first comparison evaluates to `true`.',
      'The first comparison evaluates to `true`.'
    ]
  },
  {
    id: 'JS-025',
    subject: 'JavaScript',
    topic: 'Arrow Functions',
    difficulty: 'Hard',
    type: 'Interview-based',
    question: 'Which of the following is NOT true about arrow functions?',
    options: [
      'They do not have their own `arguments` object',
      'They cannot be used as constructors with the `new` keyword',
      'They bind `this` dynamically based on how they are called',
      'They inherit `this` lexically from their enclosing scope'
    ],
    correctAnswer: 2,
    explanation: 'Arrow functions do NOT have dynamic `this` binding. Instead, they capture `this` lexically from the surrounding scope where they are defined.',
    optionExplanations: [
      'True: Arrow functions lack their own `arguments` object (use rest parameters `...args` instead).',
      'True: Calling `new` on an arrow function throws a `TypeError`.',
      'Correct (not true): Arrow functions use lexical `this`, not dynamic `this`.',
      'True: Lexical `this` is one of the defining features of arrow functions.'
    ]
  },
  {
    id: 'JS-026',
    subject: 'JavaScript',
    topic: 'Functions',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this function with dependent default parameters print?',
    code: `function test(a, b = a) {
  return a + b;
}
console.log(test(5));`,
    options: ['NaN', '10', 'ReferenceError', '5'],
    correctAnswer: 1,
    explanation: 'Default parameters are evaluated left-to-right, so earlier parameters like `a` are already in scope when `b = a` is evaluated.',
    optionExplanations: [
      'Since `a` is `5`, `b` defaults to `5`, so `5 + 5` is not `NaN`.',
      'Correct: `a` is `5`, `b` defaults to `a` (`5`), and `5 + 5` returns `10`.',
      'Earlier parameters are accessible to later default expressions (only referencing later parameters would throw).',
      '`b` is `5`, not `0`.'
    ]
  },
  {
    id: 'JS-027',
    subject: 'JavaScript',
    topic: 'Data Types',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is the output of `console.log(0.1 + 0.2 === 0.3)`?',
    options: ['true', 'false', 'NaN', 'TypeError'],
    correctAnswer: 1,
    explanation: 'JavaScript uses IEEE 754 binary floating-point numbers, where `0.1 + 0.2` evaluates to `0.30000000000000004`, which is not strictly equal to `0.3`.',
    optionExplanations: [
      'Binary floating-point representation introduces a tiny rounding error.',
      'Correct: `0.1 + 0.2` is `0.30000000000000004`, so `=== 0.3` is `false`.',
      'Both sides are valid numbers, so the comparison returns a boolean.',
      'No error is thrown.'
    ]
  },
  {
    id: 'JS-028',
    subject: 'JavaScript',
    topic: 'Loops',
    difficulty: 'Hard',
    type: 'Code Output',
    question: 'What does this code log?',
    code: `const arr = [10, 20];
arr.customProp = 30;
for (const key in arr) {
  console.log(key);
}`,
    options: ['10, 20', '"0", "1"', '"0", "1", "customProp"', '10, 20, 30'],
    correctAnswer: 2,
    explanation: '`for...in` iterates over all enumerable property keys of an object, including array indices (`"0"`, `"1"`) and any custom properties added to the array.',
    optionExplanations: [
      '`for...in` yields keys, not values.',
      'It also includes the enumerable custom property `"customProp"`.',
      'Correct: `for...in` logs `"0"`, `"1"`, and `"customProp"`.',
      '`for...of` would log `10, 20` (and ignore `customProp`), not `for...in`.'
    ]
  },
  {
    id: 'JS-029',
    subject: 'JavaScript',
    topic: 'Conditional Statements',
    difficulty: 'Hard',
    type: 'Tricky',
    question: 'What is logged when checking `"0"` in an `if...else if` chain?',
    code: `const x = "0";
if (x) {
  console.log("Truthy");
} else if (x == false) {
  console.log("Loose False");
}`,
    options: ['"Loose False"', '"Truthy"', 'Both are logged', 'Nothing is logged'],
    correctAnswer: 1,
    explanation: '`"0"` is a non-empty string, so in `if (x)` it is truthy and logs `"Truthy"`. Even though `"0" == false` is `true` with `==`, the `else if` branch is never reached.',
    optionExplanations: [
      'The first `if (x)` succeeds, so `else if` is skipped.',
      'Correct: `"0"` is truthy in a boolean context, so `"Truthy"` is logged.',
      'Only one branch of an `if / else if` chain executes.',
      'The `if` condition is truthy, so it logs `"Truthy"`.'
    ]
  },
  {
    id: 'JS-030',
    subject: 'JavaScript',
    topic: 'Functions',
    difficulty: 'Hard',
    type: 'Advanced',
    question: 'What is the output of this Immediately Invoked Function Expression (IIFE)?',
    code: `const result = (function(x) {
  return function(y) {
    return x + y;
  };
})(10)(5);
console.log(result);`,
    options: ['10', '5', '15', 'TypeError'],
    correctAnswer: 2,
    explanation: 'The IIFE runs immediately with `x = 10` and returns an inner function. That returned function is immediately called with `y = 5`, returning `10 + 5 = 15`.',
    optionExplanations: [
      '`10` is only the outer argument.',
      '`5` is only the inner argument.',
      'Correct: The outer call returns a closure over `x = 10`, and `(5)` invokes it to return `15`.',
      'Invoking a returned function immediately with `(5)` is valid currying.'
    ]
  }
];
